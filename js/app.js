// ============================================================
// Main application: animation engine, text processing, UI
// ============================================================

(function() {
  const canvas = document.getElementById('signCanvas');
  const ctx = canvas.getContext('2d');
  const signLabel = document.getElementById('signLabel');
  const signWords = document.getElementById('signWords');
  const statusBar = document.getElementById('statusBar');
  const inputText = document.getElementById('inputText');
  const btnPlay = document.getElementById('btnPlay');
  const btnPause = document.getElementById('btnPause');
  const btnStop = document.getElementById('btnStop');
  const speedSlider = document.getElementById('speedSlider');
  const speedValue = document.getElementById('speedValue');

  // Animation state
  let currentPose = Object.assign({}, REST_POSE);
  let targetPose = null;
  let animQueue = [];       // Queue of sign objects to play
  let currentFrames = null; // Current sign's keyframe array
  let frameIndex = 0;
  let frameStart = 0;
  let frameDuration = 0;
  let prevPose = null;
  let isPlaying = false;
  let isPaused = false;
  let speed = 1.0;
  let currentSignWord = '';
  let animFrame = null;
  let wordElements = [];

  // ---- Pose interpolation ----

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function easeInOut(t) {
    return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
  }

  function lerpPose(from, to, t) {
    const et = easeInOut(t);
    const result = {};
    for (const key of Object.keys(from)) {
      if (to[key] !== undefined) {
        if (typeof from[key] === 'number') {
          result[key] = lerp(from[key], to[key], et);
        } else {
          // String values (hand shapes, mouth, eyes): snap at midpoint
          result[key] = t < 0.5 ? from[key] : to[key];
        }
      } else {
        result[key] = from[key];
      }
    }
    return result;
  }

  function expandFrame(frame, basePose) {
    // Fill in missing fields from basePose
    const full = {};
    for (const key of Object.keys(basePose)) {
      full[key] = frame[key] !== undefined ? frame[key] : basePose[key];
    }
    return full;
  }

  // ---- Text to signs ----

  function textToSigns(text) {
    // Remove punctuation and whitespace
    const cleaned = text.replace(/[，。！？、；：""''（）【】\s,.!?;:'"()\[\]{}\u3000~@#\$%\^&\*\-_\+=<>/\\|]/g, '');
    if (!cleaned) return [];

    const results = [];
    let pos = 0;

    while (pos < cleaned.length) {
      let matched = false;

      // Try longest match first
      for (const key of SIGN_KEYS) {
        if (cleaned.substring(pos, pos + key.length) === key) {
          results.push({ word: key, sign: SIGN_DB[key], unknown: false });
          pos += key.length;
          matched = true;
          break;
        }
      }

      if (!matched) {
        // Single character - mark as unknown
        const ch = cleaned[pos];
        if (SIGN_DB[ch]) {
          results.push({ word: ch, sign: SIGN_DB[ch], unknown: false });
        } else {
          results.push({ word: ch, sign: null, unknown: true });
        }
        pos++;
      }
    }

    return results;
  }

  // ---- Playback control ----

  function startPlayback(signs) {
    if (signs.length === 0) return;

    animQueue = [];
    for (const s of signs) {
      if (s.sign && !s.unknown) {
        // Add transition to rest between signs
        animQueue.push({
          word: s.word,
          frames: buildSignFrames(s.sign.frames),
        });
      }
    }

    if (animQueue.length === 0) {
      statusBar.textContent = '没有找到可用的手语词汇';
      return;
    }

    isPlaying = true;
    isPaused = false;
    updateButtons();

    // Start with first sign
    playNextSign();
    if (!animFrame) {
      animFrame = requestAnimationFrame(animLoop);
    }
  }

  function buildSignFrames(rawFrames) {
    // Build full keyframe sequence with pose interpolation
    const frames = [];
    let basePose = Object.assign({}, REST_POSE);

    // Transition to first frame
    const first = expandFrame(rawFrames[0], basePose);
    frames.push({ pose: first, duration: 350 });

    for (let i = 0; i < rawFrames.length; i++) {
      const fullFrame = expandFrame(rawFrames[i], basePose);
      frames.push({ pose: fullFrame, duration: rawFrames[i].d || 400 });
      basePose = fullFrame;
    }

    // Return to rest
    frames.push({ pose: Object.assign({}, REST_POSE), duration: 350 });

    return frames;
  }

  function playNextSign() {
    if (animQueue.length === 0) {
      stopPlayback();
      return;
    }

    const sign = animQueue.shift();
    currentFrames = sign.frames;
    currentSignWord = sign.word;
    frameIndex = 0;
    prevPose = Object.assign({}, currentPose);

    const frame = currentFrames[0];
    targetPose = frame.pose;
    frameDuration = frame.duration / speed;
    frameStart = performance.now();

    // Update UI
    signLabel.textContent = currentSignWord;
    signLabel.classList.add('visible');
    highlightCurrentWord(currentSignWord);
    statusBar.textContent = '正在演示: ' + currentSignWord;
  }

  function advanceFrame() {
    frameIndex++;
    if (frameIndex >= currentFrames.length) {
      playNextSign();
      return;
    }

    prevPose = Object.assign({}, currentPose);
    const frame = currentFrames[frameIndex];
    targetPose = frame.pose;
    frameDuration = frame.duration / speed;
    frameStart = performance.now();
  }

  function stopPlayback() {
    isPlaying = false;
    isPaused = false;
    currentFrames = null;
    frameIndex = 0;
    currentSignWord = '';
    animQueue = [];

    signLabel.classList.remove('visible');
    clearWordHighlights();
    statusBar.textContent = '播放完成';

    // Return to rest
    targetPose = Object.assign({}, REST_POSE);
    prevPose = Object.assign({}, currentPose);
    frameDuration = 400;
    frameStart = performance.now();

    updateButtons();
  }

  function togglePause() {
    if (!isPlaying) return;
    isPaused = !isPaused;
    if (!isPaused) {
      frameStart = performance.now() - (1 - progress) * frameDuration;
      if (!animFrame) {
        animFrame = requestAnimationFrame(animLoop);
      }
    }
    updateButtons();
    statusBar.textContent = isPaused ? '已暂停' : '继续播放';
  }

  let progress = 0;

  // ---- Animation loop ----

  function animLoop(timestamp) {
    if (!isPlaying && !targetPose) {
      animFrame = null;
      return;
    }

    if (!isPaused) {
      const elapsed = timestamp - frameStart;
      progress = Math.min(elapsed / frameDuration, 1.0);

      currentPose = lerpPose(prevPose, targetPose, progress);

      if (progress >= 1.0) {
        currentPose = Object.assign({}, targetPose);
        if (isPlaying) {
          advanceFrame();
        } else {
          targetPose = null;
        }
      }
    }

    renderCharacter(ctx, currentPose);
    animFrame = requestAnimationFrame(animLoop);
  }

  // ---- UI ----

  function updateButtons() {
    btnPlay.disabled = isPlaying;
    btnPause.disabled = !isPlaying;
    btnStop.disabled = !isPlaying;

    if (isPaused) {
      btnPause.innerHTML = '&#9654; 继续';
    } else {
      btnPause.innerHTML = '&#10074;&#10074; 暂停';
    }
  }

  function displaySignWords(signs) {
    signWords.innerHTML = '';
    wordElements = [];

    for (const s of signs) {
      const el = document.createElement('span');
      el.className = 'sign-word' + (s.unknown ? ' unknown' : '');
      el.textContent = s.word;
      el.dataset.word = s.word;
      signWords.appendChild(el);
      wordElements.push({ el, word: s.word });
    }
  }

  function highlightCurrentWord(word) {
    for (const we of wordElements) {
      we.el.classList.remove('active');
    }
    for (const we of wordElements) {
      if (we.word === word && !we.el.classList.contains('active')) {
        we.el.classList.add('active');
        break;
      }
    }
  }

  function clearWordHighlights() {
    for (const we of wordElements) {
      we.el.classList.remove('active');
    }
  }

  function handleTranslate() {
    const text = inputText.value.trim();
    if (!text) {
      statusBar.textContent = '请输入文字';
      return;
    }

    // Stop current playback
    if (isPlaying) {
      stopPlayback();
    }

    const signs = textToSigns(text);
    displaySignWords(signs);

    const knownCount = signs.filter(s => !s.unknown).length;
    const unknownWords = signs.filter(s => s.unknown).map(s => s.word);

    if (unknownWords.length > 0) {
      statusBar.textContent = '翻译了 ' + knownCount + '/' + signs.length + ' 个词汇（未收录: ' + unknownWords.join('') + '）';
    } else {
      statusBar.textContent = '找到 ' + knownCount + ' 个手语词汇，开始演示';
    }

    startPlayback(signs);
  }

  // ---- Event listeners ----

  btnPlay.addEventListener('click', handleTranslate);

  btnPause.addEventListener('click', togglePause);

  btnStop.addEventListener('click', stopPlayback);

  speedSlider.addEventListener('input', function() {
    speed = parseFloat(this.value);
    speedValue.textContent = speed.toFixed(1) + 'x';
    // Recalculate current frame timing
    if (isPlaying && !isPaused) {
      frameDuration = (currentFrames && currentFrames[frameIndex] ? currentFrames[frameIndex].duration : 400) / speed;
    }
  });

  // Preset buttons
  document.querySelectorAll('.preset-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      inputText.value = this.dataset.text;
      handleTranslate();
    });
  });

  // Enter key in textarea
  inputText.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleTranslate();
    }
  });

  // ---- Initial render ----

  targetPose = Object.assign({}, REST_POSE);
  prevPose = Object.assign({}, REST_POSE);
  currentPose = Object.assign({}, REST_POSE);
  frameDuration = 100;
  frameStart = performance.now();
  renderCharacter(ctx, currentPose);
  statusBar.textContent = '准备就绪，请输入文字并点击翻译';

  // Enable play button when there's text
  inputText.addEventListener('input', function() {
    btnPlay.disabled = !this.value.trim() || isPlaying;
  });

})();

// ============================================================
// Character rendering engine for sign language avatar
// ============================================================

const CharConfig = {
  cx: 300,
  headY: 125,
  headR: 48,
  earSize: 10,
  neckLen: 25,
  shoulderY: 195,
  shoulderSpread: 52,
  torsoTop: 200,
  torsoBot: 390,
  torsoW: 95,
  hipY: 390,
  upperArm: 100,
  forearm: 90,
  handSize: 22,
  upperLeg: 100,
  lowerLeg: 95,
  skin: '#FFD5B8',
  skinShade: '#F0BFA0',
  skinDark: '#DFA07A',
  hair: '#3B2716',
  handBase: '#F5C4A0',
  handLight: '#FDDCC0',
  handMid: '#E8AD80',
  handDark: '#C98D60',
  handOutline: '#A87040',
  handJoint: 'rgba(160,100,50,0.35)',
  fingerNail: '#F2CEB5',
  shirt: '#4A7FD9',
  shirtShade: '#3B6BC2',
  pants: '#3D5A80',
  pantsShade: '#2E4A6B',
  shoe: '#2A2A2A',
  eyeColor: '#2A2A2A',
  mouthColor: '#C06060',
  lipColor: '#D47070',
  lipDark: '#A04040',
  browColor: '#3B2716',
  cheekColor: 'rgba(255,150,130,0.25)',
};

function computeArmJoints(side, shoulderAngle, elbowAngle) {
  const sign = side === 'left' ? 1 : -1;
  const sx = CharConfig.cx + sign * CharConfig.shoulderSpread;
  const sy = CharConfig.shoulderY;
  const sRad = shoulderAngle * Math.PI / 180;
  const elbow = {
    x: sx + CharConfig.upperArm * Math.sin(sRad) * sign,
    y: sy + CharConfig.upperArm * Math.cos(sRad),
  };
  const eRad = elbowAngle * Math.PI / 180;
  const hand = {
    x: elbow.x + CharConfig.forearm * Math.sin(eRad) * sign,
    y: elbow.y + CharConfig.forearm * Math.cos(eRad),
  };
  return { shoulder: { x: sx, y: sy }, elbow, hand };
}

function drawLimb(ctx, x1, y1, x2, y2, width, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

// ---- 3D finger rendering ----

function drawFinger(ctx, bx, by, angle, len, w, curl) {
  var C = CharConfig;
  var a = angle * Math.PI / 180;
  var seg1 = len * 0.4, seg2 = len * 0.35, seg3 = len * 0.25;
  var curlRad = curl * Math.PI * 0.7;
  var j1x = bx + Math.sin(a) * seg1;
  var j1y = by - Math.cos(a) * seg1;
  var a2 = a + curlRad * 0.6;
  var j2x = j1x + Math.sin(a2) * seg2;
  var j2y = j1y - Math.cos(a2) * seg2;
  var a3 = a + curlRad;
  var tx = j2x + Math.sin(a3) * seg3;
  var ty = j2y - Math.cos(a3) * seg3;

  // Shadow
  ctx.strokeStyle = C.handDark;
  ctx.lineWidth = w + 2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(bx, by);
  ctx.lineTo(j1x, j1y);
  ctx.lineTo(j2x, j2y);
  ctx.lineTo(tx, ty);
  ctx.stroke();

  // Main
  ctx.strokeStyle = C.handBase;
  ctx.lineWidth = w;
  ctx.beginPath();
  ctx.moveTo(bx, by);
  ctx.lineTo(j1x, j1y);
  ctx.lineTo(j2x, j2y);
  ctx.lineTo(tx, ty);
  ctx.stroke();

  // Highlight
  ctx.strokeStyle = C.handLight;
  ctx.lineWidth = Math.max(1, w * 0.3);
  ctx.beginPath();
  ctx.moveTo(bx - w*0.15, by);
  ctx.lineTo(j1x - w*0.15, j1y);
  ctx.lineTo(j2x - w*0.15, j2y);
  ctx.lineTo(tx - w*0.15, ty);
  ctx.stroke();

  // Knuckle joints
  ctx.fillStyle = C.handJoint;
  ctx.beginPath(); ctx.arc(j1x, j1y, w*0.35, 0, Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(j2x, j2y, w*0.3, 0, Math.PI*2); ctx.fill();

  // Nail
  if (curl < 0.5) {
    ctx.fillStyle = C.fingerNail;
    ctx.beginPath();
    ctx.ellipse(tx, ty, w*0.25, w*0.2, a3, 0, Math.PI*2);
    ctx.fill();
  }
}

function drawPalm(ctx, x, y, w, h, angle) {
  var C = CharConfig;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle * Math.PI / 180);
  ctx.fillStyle = C.handDark;
  drawRoundedRect(ctx, -w/2-1, -h/2-1, w+2, h+2, w*0.3);
  ctx.fill();
  ctx.fillStyle = C.handBase;
  drawRoundedRect(ctx, -w/2, -h/2, w, h, w*0.3);
  ctx.fill();
  ctx.fillStyle = C.handLight;
  ctx.globalAlpha = 0.5;
  drawRoundedRect(ctx, -w*0.35, -h*0.4, w*0.45, h*0.5, w*0.15);
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.strokeStyle = C.handJoint;
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(-w*0.3, h*0.05);
  ctx.quadraticCurveTo(0, h*0.15, w*0.3, 0);
  ctx.stroke();
  ctx.restore();
}

// 5 fingers: thumb, index, middle, ring, pinky
var FINGERS = [
  {angle:-55, len:0.85, w:0.85, ox:-0.45, oy:0.15, name:'thumb'},
  {angle:-18, len:1.0,  w:0.7,  ox:-0.25, oy:-0.4, name:'index'},
  {angle:-3,  len:1.05, w:0.7,  ox:-0.02, oy:-0.45,name:'middle'},
  {angle:12,  len:0.9,  w:0.65, ox:0.2,   oy:-0.4, name:'ring'},
  {angle:28,  len:0.75, w:0.55, ox:0.38,  oy:-0.3, name:'pinky'},
];

function drawHandShape(ctx, x, y, shape, rotation, side) {
  var C = CharConfig;
  var s = C.handSize;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation * Math.PI / 180);
  var pw = s*1.6, ph = s*1.8;

  if (shape === 'open') {
    drawPalm(ctx, 0, s*0.1, pw, ph, 0);
    for (var i=0; i<FINGERS.length; i++) {
      var f = FINGERS[i];
      drawFinger(ctx, f.ox*pw, f.oy*ph+s*0.1, f.angle, f.len*s*1.1, f.w*6, 0);
    }
  } else if (shape === 'fist') {
    drawPalm(ctx, 0, 0, pw*0.9, ph*0.7, 0);
    for (var i=0; i<FINGERS.length; i++) {
      var f = FINGERS[i];
      drawFinger(ctx, f.ox*pw*0.9, -ph*0.1, f.angle, f.len*s*0.7, f.w*6, 1.0);
    }
    ctx.fillStyle = C.handMid;
    ctx.beginPath(); ctx.arc(0, -s*0.1, s*0.55, 0, Math.PI*2); ctx.fill();
    ctx.strokeStyle = C.handOutline;
    ctx.lineWidth = 1.2;
    ctx.stroke();
  } else if (shape === 'point') {
    drawPalm(ctx, 0, s*0.1, pw*0.9, ph*0.75, 0);
    for (var i=0; i<FINGERS.length; i++) {
      var f = FINGERS[i];
      var ext = f.name === 'index';
      var bx = f.ox*pw*0.9;
      var by = ext ? f.oy*ph*0.75+s*0.1 : -ph*0.05;
      var crl = ext ? 0 : 0.95;
      var ln = ext ? f.len*s*1.2 : f.len*s*0.6;
      drawFinger(ctx, bx, by, f.angle, ln, f.w*6, crl);
    }
  } else if (shape === 'thumbsup') {
    drawPalm(ctx, 0, s*0.15, pw*0.85, ph*0.65, 0);
    for (var i=0; i<FINGERS.length; i++) {
      var f = FINGERS[i];
      if (f.name === 'thumb') {
        drawFinger(ctx, f.ox*pw*0.85, f.oy*ph*0.65+s*0.15, f.angle, f.len*s*1.3, f.w*6, 0);
      } else {
        drawFinger(ctx, f.ox*pw*0.85, -ph*0.0, f.angle, f.len*s*0.6, f.w*6, 1.0);
      }
    }
  } else if (shape === 'peace') {
    drawPalm(ctx, 0, s*0.1, pw*0.9, ph*0.75, 0);
    for (var i=0; i<FINGERS.length; i++) {
      var f = FINGERS[i];
      var ext = f.name === 'index' || f.name === 'middle';
      var bx = f.ox*pw*0.9;
      var by = ext ? f.oy*ph*0.75+s*0.1 : -ph*0.05;
      var crl = ext ? 0 : 0.95;
      var ln = ext ? f.len*s*1.15 : f.len*s*0.6;
      var ang = f.name==='index' ? f.angle-6 : (f.name==='middle' ? f.angle+6 : f.angle);
      drawFinger(ctx, bx, by, ang, ln, f.w*6, crl);
    }
  } else if (shape === 'flat') {
    var fw = pw*1.1, fh = ph*0.85;
    drawPalm(ctx, 0, s*0.05, fw, fh, 0);
    for (var i=0; i<FINGERS.length; i++) {
      var f = FINGERS[i];
      drawFinger(ctx, f.ox*fw, f.oy*fh+s*0.05, f.angle*0.4, f.len*s*1.1, f.w*5.5, 0);
    }
  } else if (shape === 'cup') {
    drawPalm(ctx, 0, s*0.05, pw*0.8, ph*0.75, 0);
    for (var i=0; i<FINGERS.length; i++) {
      var f = FINGERS[i];
      var crl = f.name === 'thumb' ? 0.6 : 0.45;
      drawFinger(ctx, f.ox*pw*0.8, f.oy*ph*0.75+s*0.05, f.angle, f.len*s*1.0, f.w*6, crl);
    }
  } else if (shape === 'ok') {
    drawPalm(ctx, 0, s*0.1, pw*0.85, ph*0.7, 0);
    for (var i=0; i<FINGERS.length; i++) {
      var f = FINGERS[i];
      var bx = f.ox*pw*0.85;
      var by = f.oy*ph*0.7+s*0.1;
      if (f.name==='thumb' || f.name==='index') {
        drawFinger(ctx, bx, by, f.angle, f.len*s*0.8, f.w*6, 0.8);
      } else {
        drawFinger(ctx, bx, by, f.angle, f.len*s*1.0, f.w*6, 0);
      }
    }
    ctx.strokeStyle = C.handOutline;
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(-s*0.15, -s*0.4, s*0.35, 0, Math.PI*2); ctx.stroke();
  } else if (shape === 'pinch') {
    drawPalm(ctx, 0, s*0.1, pw*0.8, ph*0.7, 0);
    for (var i=0; i<FINGERS.length; i++) {
      var f = FINGERS[i];
      var bx = f.ox*pw*0.8;
      if (f.name==='thumb' || f.name==='index') {
        var pa = f.name==='thumb' ? -30 : -10;
        drawFinger(ctx, bx, f.oy*ph*0.7+s*0.1, pa, f.len*s*0.9, f.w*6, 0.7);
      } else {
        drawFinger(ctx, bx, -ph*0.05, f.angle, f.len*s*0.6, f.w*6, 0.95);
      }
    }
  } else if (shape === 'hook') {
    drawPalm(ctx, 0, s*0.1, pw*0.85, ph*0.7, 0);
    for (var i=0; i<FINGERS.length; i++) {
      var f = FINGERS[i];
      if (f.name==='index') {
        drawFinger(ctx, f.ox*pw*0.85, f.oy*ph*0.7+s*0.1, f.angle, f.len*s*1.0, f.w*6, 0.65);
      } else {
        drawFinger(ctx, f.ox*pw*0.85, -ph*0.05, f.angle, f.len*s*0.6, f.w*6, 0.95);
      }
    }
  } else if (shape === 'wave') {
    drawPalm(ctx, 0, s*0.1, pw, ph, 0);
    for (var i=0; i<FINGERS.length; i++) {
      var f = FINGERS[i];
      drawFinger(ctx, f.ox*pw, f.oy*ph+s*0.1, f.angle, f.len*s*1.1, f.w*6, 0);
    }
  } else {
    drawPalm(ctx, 0, 0, pw, ph, 0);
    for (var i=0; i<FINGERS.length; i++) {
      var f = FINGERS[i];
      drawFinger(ctx, f.ox*pw, f.oy*ph, f.angle, f.len*s*1.1, f.w*6, 0);
    }
  }
  ctx.restore();
}

// ---- Body parts ----

function drawLegs(ctx) {
  var C = CharConfig;
  var hL = C.cx - 22, hR = C.cx + 22;
  var fy = C.hipY + C.upperLeg + C.lowerLeg;
  drawLimb(ctx, hR, C.hipY, hR+10, C.hipY+C.upperLeg, 22, C.pants);
  drawLimb(ctx, hR+10, C.hipY+C.upperLeg, hR+8, fy, 20, C.pantsShade);
  drawLimb(ctx, hL, C.hipY, hL-10, C.hipY+C.upperLeg, 22, C.pants);
  drawLimb(ctx, hL-10, C.hipY+C.upperLeg, hL-8, fy, 20, C.pantsShade);
  ctx.fillStyle = C.shoe;
  ctx.beginPath(); ctx.ellipse(hR+8, fy+3, 18, 8, 0, 0, Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(hL-8, fy+3, 18, 8, 0, 0, Math.PI*2); ctx.fill();
}

function drawTorso(ctx) {
  var C = CharConfig, hw = C.torsoW/2;
  ctx.fillStyle = C.shirt;
  ctx.beginPath();
  ctx.moveTo(C.cx-hw+5, C.torsoTop);
  ctx.lineTo(C.cx+hw-5, C.torsoTop);
  ctx.lineTo(C.cx+hw-10, C.torsoBot);
  ctx.lineTo(C.cx-hw+10, C.torsoBot);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = C.shirtShade;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(C.cx, C.torsoTop+5, 22, 0.15*Math.PI, 0.85*Math.PI);
  ctx.stroke();
  ctx.strokeStyle = C.shirtShade;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(C.cx, C.torsoTop+27);
  ctx.lineTo(C.cx, C.torsoBot-10);
  ctx.stroke();
}

function drawArm(ctx, joints, behindBody) {
  var C = CharConfig;
  ctx.globalAlpha = behindBody ? 0.5 : 1.0;
  drawLimb(ctx, joints.shoulder.x, joints.shoulder.y, joints.elbow.x, joints.elbow.y, 20, C.shirt);
  drawLimb(ctx, joints.elbow.x, joints.elbow.y, joints.hand.x, joints.hand.y, 17, C.handBase);
  ctx.globalAlpha = 1.0;
}

// ---- Head and face ----

function drawHead(ctx, pose) {
  var C = CharConfig, cx = C.cx, hy = C.headY;
  ctx.fillStyle = C.skin;
  drawRoundedRect(ctx, cx-14, hy+C.headR-5, 28, C.neckLen+10, 5);
  ctx.fill();
  ctx.fillStyle = C.hair;
  ctx.beginPath(); ctx.arc(cx, hy, C.headR+3, 1.1*Math.PI, 1.9*Math.PI); ctx.closePath(); ctx.fill();
  ctx.fillStyle = C.skin;
  ctx.beginPath(); ctx.arc(cx, hy, C.headR, 0, Math.PI*2); ctx.fill();
  ctx.fillStyle = C.hair;
  ctx.beginPath(); ctx.ellipse(cx, hy-C.headR*0.45, C.headR+2, C.headR*0.55, 0, Math.PI, 2*Math.PI); ctx.fill();
  ctx.fillStyle = C.skinShade;
  ctx.beginPath(); ctx.ellipse(cx-C.headR+2, hy+3, C.earSize, C.earSize*0.7, 0, 0, Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(cx+C.headR-2, hy+3, C.earSize, C.earSize*0.7, 0, 0, Math.PI*2); ctx.fill();
  drawFace(ctx, pose);
}

function drawFace(ctx, pose) {
  var C = CharConfig;
  var tilt = (pose.headTilt || 0) * Math.PI / 180;
  ctx.save();
  ctx.translate(CharConfig.cx, CharConfig.headY);
  ctx.rotate(tilt);

  // Eyebrows
  var bh = pose.eyes === 'angry' ? -4 : pose.eyes === 'sad' ? 4 : 0;
  ctx.strokeStyle = C.browColor;
  ctx.lineWidth = 2.5;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-22, -14+bh); ctx.quadraticCurveTo(-14, -20+bh, -6, -14+bh); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(6, -14+bh); ctx.quadraticCurveTo(14, -20+bh, 22, -14+bh); ctx.stroke();

  // Eyes
  if (pose.eyes === 'closed') {
    ctx.strokeStyle = C.eyeColor; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-22,-4); ctx.lineTo(-8,-4); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(8,-4); ctx.lineTo(22,-4); ctx.stroke();
  } else {
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.ellipse(-15,-4,9,6,0,0,Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(15,-4,9,6,0,0,Math.PI*2); ctx.fill();
    ctx.fillStyle = C.eyeColor;
    ctx.beginPath(); ctx.arc(-15,-3,3.5,0,Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.arc(15,-3,3.5,0,Math.PI*2); ctx.fill();
    if (pose.eyes === 'half') {
      ctx.strokeStyle = C.skin; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-24,-7); ctx.lineTo(-6,-7); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(6,-7); ctx.lineTo(24,-7); ctx.stroke();
    }
  }

  // Cheeks
  ctx.fillStyle = C.cheekColor;
  ctx.beginPath(); ctx.arc(-28,10,10,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(28,10,10,0,Math.PI*2); ctx.fill();

  // Mouth with detailed lip shapes
  drawMouth(ctx, pose.mouth || 'neutral');
  ctx.restore();
}

function drawMouth(ctx, shape) {
  var C = CharConfig, my = 18;
  switch (shape) {
    case 'smile':
      ctx.fillStyle = C.lipColor;
      ctx.beginPath();
      ctx.moveTo(-12,my); ctx.quadraticCurveTo(-6,my-2,0,my+2);
      ctx.quadraticCurveTo(6,my-2,12,my); ctx.quadraticCurveTo(6,my+10,0,my+10);
      ctx.quadraticCurveTo(-6,my+10,-12,my); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.moveTo(-8,my+1); ctx.quadraticCurveTo(0,my+4,8,my+1);
      ctx.lineTo(8,my+3); ctx.quadraticCurveTo(0,my+6,-8,my+3); ctx.fill();
      break;
    case 'open':
      ctx.fillStyle = C.lipDark;
      ctx.beginPath(); ctx.ellipse(0,my+3,9,7,0,0,Math.PI*2); ctx.fill();
      ctx.fillStyle = '#8B3030';
      ctx.beginPath(); ctx.ellipse(0,my+3,7,5,0,0,Math.PI*2); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.ellipse(0,my+1,5,2.5,0,0,Math.PI); ctx.fill();
      ctx.strokeStyle = C.lipColor; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(0,my+3,9,7,0,0,Math.PI*2); ctx.stroke();
      break;
    case 'frown':
      ctx.fillStyle = C.lipColor;
      ctx.beginPath(); ctx.moveTo(-10,my+5); ctx.quadraticCurveTo(-5,my+1,0,my+2);
      ctx.quadraticCurveTo(5,my+1,10,my+5); ctx.quadraticCurveTo(5,my+4,0,my+5);
      ctx.quadraticCurveTo(-5,my+4,-10,my+5); ctx.fill();
      break;
    case 'tense':
      ctx.fillStyle = C.lipColor;
      ctx.beginPath(); ctx.moveTo(-9,my+3); ctx.quadraticCurveTo(0,my+1,9,my+3);
      ctx.quadraticCurveTo(0,my+5,-9,my+3); ctx.fill();
      ctx.strokeStyle = C.lipDark; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(-8,my+3); ctx.lineTo(8,my+3); ctx.stroke();
      break;
    case 'round':
      ctx.fillStyle = C.lipDark;
      ctx.beginPath(); ctx.ellipse(0,my+3,5,6,0,0,Math.PI*2); ctx.fill();
      ctx.fillStyle = '#6B2020';
      ctx.beginPath(); ctx.ellipse(0,my+3,3,4,0,0,Math.PI*2); ctx.fill();
      ctx.strokeStyle = C.lipColor; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(0,my+3,5,6,0,0,Math.PI*2); ctx.stroke();
      break;
    case 'wide':
      ctx.fillStyle = C.lipColor;
      ctx.beginPath(); ctx.moveTo(-14,my+2); ctx.quadraticCurveTo(-7,my,0,my+2);
      ctx.quadraticCurveTo(7,my,14,my+2); ctx.quadraticCurveTo(7,my+6,0,my+5);
      ctx.quadraticCurveTo(-7,my+6,-14,my+2); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.fillRect(-10,my+2,20,2);
      break;
    case 'pout':
      ctx.fillStyle = C.lipColor;
      ctx.beginPath(); ctx.ellipse(0,my+4,7,5,0,0,Math.PI*2); ctx.fill();
      ctx.fillStyle = C.lipDark;
      ctx.beginPath(); ctx.ellipse(0,my+4,4,3,0,0,Math.PI*2); ctx.fill();
      ctx.strokeStyle = C.mouthColor; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.ellipse(0,my+4,7,5,0,0,Math.PI*2); ctx.stroke();
      break;
    case 'bigopen':
      ctx.fillStyle = C.lipDark;
      ctx.beginPath(); ctx.ellipse(0,my+4,11,9,0,0,Math.PI*2); ctx.fill();
      ctx.fillStyle = '#6B2020';
      ctx.beginPath(); ctx.ellipse(0,my+4,9,7,0,0,Math.PI*2); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.ellipse(0,my+1,7,3,0,0,Math.PI); ctx.fill();
      ctx.strokeStyle = C.lipColor; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.ellipse(0,my+4,11,9,0,0,Math.PI*2); ctx.stroke();
      break;
    default:
      ctx.fillStyle = C.lipColor;
      ctx.beginPath(); ctx.moveTo(-8,my+3); ctx.quadraticCurveTo(0,my+1,8,my+3);
      ctx.quadraticCurveTo(0,my+6,-8,my+3); ctx.fill();
  }
}

// ---- Main render ----

function renderCharacter(ctx, pose) {
  ctx.clearRect(0, 0, 600, 680);
  var lj = computeArmJoints('left', pose.ls||10, pose.le||10);
  var rj = computeArmJoints('right', pose.rs||-10, pose.re||-10);
  var lb = (pose.ls||10) > 90, rb = (pose.rs||-10) < -90;
  if (lb) drawArm(ctx, lj, true);
  if (rb) drawArm(ctx, rj, true);
  drawLegs(ctx);
  drawTorso(ctx);
  if (!lb) drawArm(ctx, lj, false);
  if (!rb) drawArm(ctx, rj, false);
  drawHead(ctx, pose);
  drawHandShape(ctx, lj.hand.x, lj.hand.y, pose.lh||'open', pose.lr||0, 'left');
  drawHandShape(ctx, rj.hand.x, rj.hand.y, pose.rh||'open', pose.rr||0, 'right');
}

var REST_POSE = {
  ls:12, le:8, lh:'open', lr:0,
  rs:-12, re:-8, rh:'open', rr:0,
  mouth:'neutral', eyes:'open', headTilt:0,
};

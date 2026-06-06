// ============================================================
// Chinese Sign Language (CSL) Dictionary
// Each sign = array of keyframes. Missing fields inherit from previous frame.
// First frame inherits from REST_POSE.
// Fields: d=duration, ls/le/lh/lr=left arm, rs/re/rh/rr=right arm, m=mouth, e=eyes, ht=headTilt
// ============================================================

const SIGN_DB = {};

function addSign(word, frames, display) {
  SIGN_DB[word] = { word, display: display || word, frames };
}

// ---- Greetings & Social ----

addSign('你好', [
  { d:400, rs:-40, re:210, rh:'wave', rr:0, m:'smile' },
  { d:300, rr:25 },
  { d:300, rr:-25 },
  { d:300, rr:25 },
  { d:400 },
]);

addSign('再见', [
  { d:400, rs:-50, re:200, rh:'wave', rr:0, m:'smile' },
  { d:300, rr:25 },
  { d:300, rr:-25 },
  { d:300, rr:25 },
  { d:400 },
]);

addSign('谢谢', [
  { d:400, rs:-30, re:180, rh:'flat', rr:0, m:'smile' },
  { d:500, rs:-60, re:230, rr:15 },
  { d:400 },
]);

addSign('对不起', [
  { d:400, rs:-25, re:200, rh:'flat', rr:10, m:'frown' },
  { d:400, rs:-15, re:220, rh:'flat', rr:-10 },
  { d:400 },
]);

addSign('请', [
  { d:400, rs:-20, re:200, rh:'flat', rr:10, m:'smile' },
  { d:400, rs:-25, re:195, rr:-5 },
  { d:400, rs:-20, re:200, rr:10 },
  { d:300 },
]);

addSign('欢迎', [
  { d:400, rs:-45, re:210, rh:'wave', rr:0, ls:45, le:210, lh:'wave', lr:0, m:'smile' },
  { d:300, rr:20, lr:-20 },
  { d:300, rr:-20, lr:20 },
  { d:300, rr:20, lr:-20 },
  { d:400 },
]);

// ---- Pronouns ----

addSign('我', [
  { d:400, rs:-5, re:200, rh:'point', rr:10, m:'neutral' },
  { d:500 },
  { d:300 },
]);

addSign('你', [
  { d:400, rs:-40, re:210, rh:'point', rr:0, m:'neutral' },
  { d:500 },
  { d:300 },
]);

addSign('他', [
  { d:400, rs:-55, re:230, rh:'point', rr:-15, m:'neutral' },
  { d:500 },
  { d:300 },
]);

addSign('她', [
  { d:400, rs:-55, re:230, rh:'point', rr:-15, m:'neutral' },
  { d:500 },
  { d:300 },
]);

addSign('我们', [
  { d:400, rs:-5, re:200, rh:'point', rr:10 },
  { d:500, rs:-40, re:210, rh:'flat', rr:0 },
  { d:400 },
]);

addSign('你们', [
  { d:400, rs:-40, re:210, rh:'point', rr:0 },
  { d:500, rs:-40, re:210, rh:'flat', rr:5 },
  { d:400 },
]);

// ---- Common Verbs ----

addSign('是', [
  { d:400, rs:-30, re:200, rh:'fist', rr:0 },
  { d:300, re:190, rr:-5 },
  { d:300, re:205, rr:5 },
  { d:400 },
]);

addSign('有', [
  { d:400, rs:-25, re:180, rh:'open', rr:0, ls:25, le:180, lh:'open', lr:0 },
  { d:400, rs:-35, re:210, rr:5, ls:35, le:210, lr:-5 },
  { d:300 },
]);

addSign('要', [
  { d:400, rs:-30, re:200, rh:'open', rr:0, m:'open' },
  { d:400, rs:-40, re:220, rh:'fist', rr:5 },
  { d:300 },
]);

addSign('吃', [
  { d:400, rs:-15, re:190, rh:'pinch', rr:5, m:'open' },
  { d:400, rs:-10, re:185, rh:'pinch', rr:0, m:'open' },
  { d:300, rs:-15, re:190, m:'neutral' },
  { d:300 },
]);

addSign('喝', [
  { d:400, rs:-15, re:190, rh:'cup', rr:0, m:'open' },
  { d:400, rs:-10, re:185, rr:-10, m:'open' },
  { d:300, rs:-15, re:190, m:'neutral' },
  { d:300 },
]);

addSign('看', [
  { d:400, rs:-20, re:200, rh:'peace', rr:0, ls:20, le:200, lh:'peace', lr:0, e:'open' },
  { d:600, e:'wide' },
  { d:400 },
]);

addSign('听', [
  { d:400, rs:5, re:200, rh:'cup', rr:10 },
  { d:600, e:'half', m:'neutral' },
  { d:400 },
]);

addSign('说', [
  { d:400, rs:-10, re:195, rh:'point', rr:10, m:'open' },
  { d:400, rs:-35, re:220, rh:'open', rr:0, m:'open' },
  { d:300 },
]);

addSign('来', [
  { d:400, rs:-50, re:230, rh:'wave', rr:-15, m:'smile' },
  { d:400, rs:-25, re:200, rr:10 },
  { d:300 },
]);

addSign('去', [
  { d:400, rs:-30, re:200, rh:'point', rr:5, m:'neutral' },
  { d:400, rs:-55, re:230, rr:-10 },
  { d:300 },
]);

addSign('做', [
  { d:400, rs:-30, re:200, rh:'fist', rr:0, ls:30, le:200, lh:'fist', lr:0 },
  { d:400, rs:-35, re:205, rr:5, ls:35, le:205, lr:-5 },
  { d:300, rs:-30, re:200, ls:30, le:200 },
  { d:300 },
]);

addSign('学', [
  { d:400, rs:-25, re:200, rh:'flat', rr:5 },
  { d:400, rs:-20, re:185, rh:'flat', rr:10 },
  { d:300 },
]);

addSign('学习', [
  { d:400, rs:-25, re:200, rh:'flat', rr:5 },
  { d:400, rs:-20, re:185, rh:'flat', rr:10 },
  { d:300, rs:-15, re:190, rh:'open', rr:0, m:'neutral' },
  { d:300 },
]);

addSign('爱', [
  { d:400, ls:30, le:210, lh:'flat', lr:5, rs:-30, re:210, rh:'flat', rr:-5, m:'smile' },
  { d:500, ls:10, le:195, lr:-5, rs:-10, re:195, rr:5 },
  { d:400 },
]);

addSign('喜欢', [
  { d:400, rs:-20, re:200, rh:'flat', rr:10, m:'smile' },
  { d:400, rs:-25, re:205, rr:5 },
  { d:300 },
]);

addSign('帮助', [
  { d:400, rs:-25, re:200, rh:'fist', rr:0, ls:25, le:200, lh:'flat', lr:0 },
  { d:400, rs:-30, re:205, ls:25, le:195 },
  { d:300 },
]);

addSign('知道', [
  { d:400, rs:-5, re:190, rh:'point', rr:15 },
  { d:400 },
  { d:300 },
]);

addSign('想', [
  { d:400, rs:5, re:200, rh:'point', rr:10, e:'half' },
  { d:600, e:'half', m:'tense' },
  { d:400 },
]);

addSign('会', [
  { d:400, rs:-25, re:200, rh:'fist', rr:0 },
  { d:300, re:190, rr:-5 },
  { d:300, re:205, rr:5 },
  { d:400 },
]);

addSign('可以', [
  { d:400, rs:-30, re:200, rh:'fist', rr:0, m:'smile' },
  { d:300, re:190 },
  { d:300, re:205 },
  { d:400 },
]);

// ---- Common Adjectives ----

addSign('好', [
  { d:400, rs:-35, re:200, rh:'thumbsup', rr:0, m:'smile' },
  { d:600, m:'smile' },
  { d:400 },
]);

addSign('大', [
  { d:400, ls:40, le:210, lh:'open', lr:-5, rs:-40, re:210, rh:'open', rr:5, m:'neutral' },
  { d:500, ls:70, le:230, lr:-10, rs:-70, re:230, rr:10 },
  { d:400 },
]);

addSign('小', [
  { d:400, ls:40, le:210, lh:'open', lr:-5, rs:-40, re:210, rh:'open', rr:5, m:'neutral' },
  { d:500, ls:20, le:195, lr:5, rs:-20, re:195, rr:-5 },
  { d:400 },
]);

addSign('多', [
  { d:400, rs:-30, re:200, rh:'open', rr:0, ls:30, le:200, lh:'open', lr:0 },
  { d:400, rs:-35, re:210, rr:5, ls:35, le:210, lr:-5 },
  { d:300, rs:-30, re:200, ls:30, le:200 },
  { d:300 },
]);

addSign('少', [
  { d:400, rs:-30, re:200, rh:'open', rr:0 },
  { d:400, rs:-25, re:200, rh:'pinch', rr:5 },
  { d:300 },
]);

addSign('高兴', [
  { d:400, ls:25, le:200, lh:'flat', lr:0, rs:-25, re:200, rh:'flat', rr:0, m:'smile' },
  { d:400, ls:40, le:210, lr:-5, rs:-40, re:210, rr:5 },
  { d:300, ls:25, le:200, rs:-25, re:200 },
  { d:300 },
]);

addSign('难过', [
  { d:400, ls:20, le:200, lh:'flat', lr:5, rs:-20, re:200, rh:'flat', rr:-5, m:'frown', e:'sad' },
  { d:400, ls:15, le:195, lr:10, rs:-15, re:195, rr:-10 },
  { d:400, m:'frown' },
]);

addSign('生气', [
  { d:400, rs:-30, re:200, rh:'fist', rr:0, m:'tense', e:'angry' },
  { d:300, rs:-35, re:195, rr:-10 },
  { d:300, rs:-25, re:205, rr:10 },
  { d:300, rs:-35, re:195, rr:-10 },
  { d:400 },
]);

addSign('很', [
  { d:400, rs:-30, re:200, rh:'flat', rr:0 },
  { d:400, rs:-40, re:215, rr:5 },
  { d:300 },
]);

// ---- Common Nouns ----

addSign('人', [
  { d:400, ls:40, le:210, lh:'point', lr:-5, rs:-40, re:210, rh:'point', rr:5, m:'neutral' },
  { d:500, ls:20, le:195, rs:-20, re:195 },
  { d:400 },
]);

addSign('家', [
  { d:400, ls:40, le:200, lh:'flat', lr:-10, rs:-40, re:200, rh:'flat', rr:10, m:'smile' },
  { d:500, ls:25, le:180, lr:0, rs:-25, re:180, rr:0 },
  { d:400 },
]);

addSign('朋友', [
  { d:400, rs:-30, re:200, rh:'hook', rr:0, ls:30, le:200, lh:'hook', lr:0, m:'smile' },
  { d:500, rs:-25, re:205, ls:25, le:205 },
  { d:400 },
]);

addSign('水', [
  { d:400, rs:-15, re:190, rh:'peace', rr:10 },
  { d:400, rs:-20, re:185, rh:'peace', rr:5 },
  { d:300 },
]);

addSign('饭', [
  { d:400, rs:-15, re:195, rh:'pinch', rr:5, ls:20, le:200, lh:'cup', lr:0 },
  { d:400, rs:-10, re:190, rr:0 },
  { d:300 },
]);

addSign('书', [
  { d:400, ls:25, le:200, lh:'flat', lr:0, rs:-25, re:200, rh:'flat', rr:0 },
  { d:400, ls:25, le:180, lr:5, rs:-25, re:180, rr:-5 },
  { d:300 },
]);

addSign('名字', [
  { d:400, rs:-20, re:200, rh:'peace', rr:0, ls:20, le:200, lh:'flat', lr:0 },
  { d:400, rs:-15, re:195, rr:5 },
  { d:300 },
]);

addSign('学校', [
  { d:400, ls:25, le:200, lh:'flat', lr:0, rs:-25, re:200, rh:'flat', rr:0 },
  { d:400, rs:-20, re:190, rh:'open', rr:5 },
  { d:300 },
]);

addSign('老师', [
  { d:400, rs:-25, re:200, rh:'flat', rr:0 },
  { d:400, rs:-20, re:210, rh:'flat', rr:5 },
  { d:300 },
]);

addSign('工作', [
  { d:400, rs:-25, re:200, rh:'fist', rr:0, ls:25, le:200, lh:'fist', lr:0 },
  { d:400, rs:-30, re:210, rr:5, ls:30, le:210, lr:-5 },
  { d:300, rs:-25, re:200, ls:25, le:200 },
  { d:300 },
]);

addSign('钱', [
  { d:400, rs:-20, re:200, rh:'thumbsup', rr:10, ls:20, le:200, lh:'flat', lr:0 },
  { d:400, rs:-15, re:195, rr:5 },
  { d:300 },
]);

addSign('天气', [
  { d:400, ls:30, le:210, lh:'open', lr:-5, rs:-30, re:210, rh:'open', rr:5 },
  { d:400, ls:25, le:205, rs:-25, re:205 },
  { d:300 },
]);

addSign('时间', [
  { d:400, rs:-25, re:200, rh:'point', rr:0 },
  { d:400, rs:-20, re:195, rr:10 },
  { d:300 },
]);

// ---- Question Words ----

addSign('什么', [
  { d:400, ls:30, le:210, lh:'open', lr:-5, rs:-30, re:210, rh:'open', rr:5, m:'open' },
  { d:300, ls:35, le:215, lr:0, rs:-35, re:215, rr:0 },
  { d:300, ls:25, le:205, lr:-10, rs:-25, re:205, rr:10 },
  { d:400, m:'open' },
]);

addSign('谁', [
  { d:400, rs:-20, re:200, rh:'point', rr:10, m:'open' },
  { d:400, rs:-25, re:195, rr:-5 },
  { d:300 },
]);

addSign('哪里', [
  { d:400, rs:-30, re:200, rh:'point', rr:0, m:'open' },
  { d:400, rs:-45, re:220, rr:-10 },
  { d:300 },
]);

addSign('怎么', [
  { d:400, rs:-25, re:200, rh:'fist', rr:0, ls:25, le:200, lh:'fist', lr:0, m:'open' },
  { d:400, rs:-30, re:210, rr:5, ls:30, le:195, lr:-5 },
  { d:300 },
]);

addSign('多少', [
  { d:400, rs:-30, re:200, rh:'open', rr:0, ls:30, le:200, lh:'open', lr:0, m:'open' },
  { d:400, rs:-35, re:210, rr:5, ls:25, le:195, lr:-5 },
  { d:300 },
]);

// ---- Function Words ----

addSign('不', [
  { d:400, rs:-30, re:200, rh:'point', rr:0, m:'tense' },
  { d:300, rs:-35, re:205, rr:15 },
  { d:300, rs:-25, re:195, rr:-15 },
  { d:300, rs:-35, re:205, rr:15 },
  { d:400 },
]);

addSign('没', [
  { d:400, rs:-25, re:200, rh:'flat', rr:0, m:'tense' },
  { d:400, rs:-15, re:190, rr:10 },
  { d:300 },
]);

addSign('都', [
  { d:400, ls:30, le:210, lh:'open', lr:-5, rs:-30, re:210, rh:'open', rr:5 },
  { d:400, ls:15, le:200, lr:0, rs:-15, re:200, rr:0 },
  { d:300 },
]);

addSign('和', [
  { d:400, ls:35, le:210, lh:'flat', lr:0, rs:-35, re:210, rh:'flat', rr:0 },
  { d:500, ls:20, le:200, rs:-20, re:200 },
  { d:300 },
]);

addSign('的', [
  { d:300, rs:-15, re:200, rh:'fist', rr:5 },
  { d:400 },
  { d:300 },
]);

addSign('了', [
  { d:300, rs:-25, re:200, rh:'flat', rr:0 },
  { d:400, rs:-30, re:210, rr:5 },
  { d:300 },
]);

addSign('吗', [
  { d:400, rs:-25, re:200, rh:'point', rr:0, m:'open', ht:5 },
  { d:400, ht:-5 },
  { d:300 },
]);

// ---- Time Words ----

addSign('今天', [
  { d:400, rs:-25, re:200, rh:'flat', rr:0 },
  { d:400, rs:-15, re:190, rh:'point', rr:10 },
  { d:300 },
]);

addSign('明天', [
  { d:400, rs:-30, re:200, rh:'point', rr:-5 },
  { d:400, rs:-40, re:210, rr:-10 },
  { d:300 },
]);

addSign('昨天', [
  { d:400, rs:10, re:200, rh:'point', rr:10 },
  { d:400, rs:20, re:210, rr:15 },
  { d:300 },
]);

addSign('现在', [
  { d:400, ls:25, le:210, lh:'flat', lr:0, rs:-25, re:210, rh:'flat', rr:0 },
  { d:400, ls:20, le:200, lr:5, rs:-20, re:200, rr:-5 },
  { d:300 },
]);

// ---- Numbers ----

addSign('一', [
  { d:400, rs:-25, re:200, rh:'point', rr:0 },
  { d:500 },
  { d:300 },
]);

addSign('二', [
  { d:400, rs:-25, re:200, rh:'peace', rr:0 },
  { d:500 },
  { d:300 },
]);

addSign('三', [
  { d:400, rs:-25, re:200, rh:'open', rr:0 },
  { d:400 },
  { d:300 },
]);

addSign('四', [
  { d:400, rs:-25, re:200, rh:'flat', rr:0 },
  { d:400 },
  { d:300 },
]);

addSign('五', [
  { d:400, rs:-25, re:200, rh:'wave', rr:0 },
  { d:400 },
  { d:300 },
]);

addSign('六', [
  { d:400, rs:-25, re:200, rh:'ok', rr:0 },
  { d:400 },
  { d:300 },
]);

addSign('七', [
  { d:400, rs:-25, re:200, rh:'point', rr:0 },
  { d:400 },
  { d:300 },
]);

addSign('八', [
  { d:400, rs:-25, re:200, rh:'peace', rr:0 },
  { d:400 },
  { d:300 },
]);

addSign('九', [
  { d:400, rs:-25, re:200, rh:'hook', rr:0 },
  { d:400 },
  { d:300 },
]);

addSign('十', [
  { d:400, rs:-25, re:200, rh:'fist', rr:0 },
  { d:500 },
  { d:300 },
]);

// ---- Extra Useful Signs ----

addSign('认识', [
  { d:400, rs:-25, re:200, rh:'point', rr:5, ls:25, le:200, lh:'point', lr:-5 },
  { d:400, rs:-20, re:195, ls:20, le:195 },
  { d:300 },
]);

addSign('请问', [
  { d:400, rs:-25, re:200, rh:'flat', rr:0, m:'open' },
  { d:400, rs:-30, re:210, rr:5 },
  { d:300 },
]);

addSign('什么', [
  { d:400, ls:30, le:210, lh:'open', lr:0, rs:-30, re:210, rh:'open', rr:0, m:'open' },
  { d:300, ls:35, le:215, rs:-25, re:205 },
  { d:300, ls:25, le:205, rs:-35, re:215 },
  { d:400 },
]);

// Characters that are often used standalone
addSign('明', [
  { d:400, rs:-30, re:200, rh:'flat', rr:0 },
  { d:400, rs:-35, re:210, rr:5 },
  { d:300 },
]);

addSign('白', [
  { d:400, rs:-25, re:200, rh:'flat', rr:0 },
  { d:400, rs:-20, re:195, rr:-5 },
  { d:300 },
]);

addSign('叫', [
  { d:400, rs:-20, re:200, rh:'flat', rr:5, m:'open' },
  { d:400, rs:-30, re:210, rr:0 },
  { d:300 },
]);

// Sort keys by length (longest first) for greedy matching
const SIGN_KEYS = Object.keys(SIGN_DB).sort((a, b) => b.length - a.length);

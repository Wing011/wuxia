// ===== 錦囊卡片：點擊翻轉 =====
document.querySelectorAll('.card').forEach(function (card) {
  card.addEventListener('click', function () {
    card.classList.toggle('flipped');
  });
});

// ===== 錦囊卡片：分類篩選 =====
var filterBtns = document.querySelectorAll('.filter-btn');
var cards = document.querySelectorAll('.card');

function applyFilter(target) {
  cards.forEach(function (card) {
    card.classList.toggle('hidden-card', card.getAttribute('data-category') !== target);
  });
}

filterBtns.forEach(function (btn) {
  btn.addEventListener('click', function () {
    filterBtns.forEach(function (b) { b.classList.remove('active'); });
    btn.classList.add('active');
    applyFilter(btn.getAttribute('data-filter'));
  });
});

// 頁面載入時，依照預設為 active 的分類按鈕先篩一次
var defaultBtn = document.querySelector('.filter-btn.active');
if (defaultBtn) applyFilter(defaultBtn.getAttribute('data-filter'));

// ===== 角色測驗 =====
var steps = document.querySelectorAll('.quiz-question');
var progressEl = document.querySelector('[data-progress]');
var resultEls = document.querySelectorAll('.quiz-result');
var restartBtn = document.querySelector('.quiz-restart');
var quizBox = document.querySelector('.quiz-box');

var EMPTY_SCORES = { chenjialuo: 0, hufei: 0, diyun: 0, qiaofeng: 0, duanyu: 0, xuzhu: 0, guojing: 0, liwenxiu: 0, weixiaobao: 0, lingfuchong: 0, yangguo: 0, shipotian: 0, zhangwuji: 0, yuanchengzhi: 0, aqing: 0 };

var currentStep = 0;
var scores = Object.assign({}, EMPTY_SCORES);

function resetQuiz() {
  currentStep = 0;
  scores = Object.assign({}, EMPTY_SCORES);
  resultEls.forEach(function (el) { el.hidden = true; });
  restartBtn.hidden = true;
  steps.forEach(function (s, i) { s.classList.toggle('active', i === 0); });
  quizBox.querySelector('.quiz-progress').style.display = 'block';
  progressEl.textContent = '1';
}

function showResult() {
  var winner = 'guojing';
  var best = -1;
  Object.keys(scores).forEach(function (key) {
    if (scores[key] > best) { best = scores[key]; winner = key; }
  });

  steps.forEach(function (s) { s.classList.remove('active'); });
  quizBox.querySelector('.quiz-progress').style.display = 'none';

  resultEls.forEach(function (el) {
    el.hidden = el.getAttribute('data-result') !== winner;
  });
  restartBtn.hidden = false;
}

document.querySelectorAll('.quiz-opt').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var char = btn.getAttribute('data-char');
    if (scores.hasOwnProperty(char)) scores[char]++;

    currentStep++;
    if (currentStep < steps.length) {
      steps.forEach(function (s, i) { s.classList.toggle('active', i === currentStep); });
      progressEl.textContent = String(currentStep + 1);
    } else {
      showResult();
    }
  });
});

if (restartBtn) {
  restartBtn.addEventListener('click', resetQuiz);
}

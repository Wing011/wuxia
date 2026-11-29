// ===== 錦囊卡片：點擊翻轉 =====
document.querySelectorAll('.card').forEach(function (card) {
  card.addEventListener('click', function () {
    card.classList.toggle('flipped');
  });
});

// ===== 錦囊卡片：分類篩選 =====
var filterBtns = document.querySelectorAll('.filter-btn');
var cards = document.querySelectorAll('.card');

filterBtns.forEach(function (btn) {
  btn.addEventListener('click', function () {
    filterBtns.forEach(function (b) { b.classList.remove('active'); });
    btn.classList.add('active');

    var target = btn.getAttribute('data-filter');
    cards.forEach(function (card) {
      var show = target === 'all' || card.getAttribute('data-category') === target;
      card.classList.toggle('hidden-card', !show);
    });
  });
});

// ===== 角色測驗 =====
var steps = document.querySelectorAll('.quiz-question');
var progressEl = document.querySelector('[data-progress]');
var resultEls = document.querySelectorAll('.quiz-result');
var restartBtn = document.querySelector('.quiz-restart');
var quizBox = document.querySelector('.quiz-box');

var currentStep = 0;
var scores = { guojing: 0, huangrong: 0, lingfuchong: 0, yangguo: 0 };

function resetQuiz() {
  currentStep = 0;
  scores = { guojing: 0, huangrong: 0, lingfuchong: 0, yangguo: 0 };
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

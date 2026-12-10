// ===== 工具：取得「今天」的穩定索引（本地時區的日曆日）=====
function getDayIndex() {
  var d = new Date();
  return d.getFullYear() * 400 + d.getMonth() * 31 + d.getDate();
}
var DAY_INDEX = getDayIndex();

// ===== 卡片共用：點擊翻轉 =====
function bindCardFlip(card) {
  card.addEventListener('click', function () {
    card.classList.toggle('flipped');
  });
}

// ===== 錦囊卡片：分類篩選（只作用在「瀏覽全部 60 則」那個網格）=====
var filterBtns = document.querySelectorAll('.filter-btn');
var allCards = document.querySelectorAll('#allCardsGrid .card');

allCards.forEach(bindCardFlip);

function applyFilter(target) {
  allCards.forEach(function (card) {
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

var defaultBtn = document.querySelector('.filter-btn.active');
if (defaultBtn) applyFilter(defaultBtn.getAttribute('data-filter'));

// ===== 今日精選：每個分類從 20 張裡挑 2 張，依日期輪替 =====
(function setupDailyPicks() {
  var dailyGrid = document.getElementById('dailyGrid');
  var dailyDate = document.getElementById('dailyDate');
  if (!dailyGrid) return;

  if (dailyDate) {
    var now = new Date();
    dailyDate.textContent = (now.getMonth() + 1) + '/' + now.getDate();
  }

  var categories = ['work', 'love', 'stress'];
  var picksPerCategory = 2;

  categories.forEach(function (cat) {
    var inCategory = Array.prototype.filter.call(allCards, function (c) {
      return c.getAttribute('data-category') === cat;
    });
    var total = inCategory.length;
    if (total === 0) return;

    var offset = DAY_INDEX % total;
    for (var i = 0; i < picksPerCategory; i++) {
      var idx = (offset + i) % total;
      var clone = inCategory[idx].cloneNode(true);
      clone.classList.remove('flipped', 'hidden-card');
      bindCardFlip(clone);
      dailyGrid.appendChild(clone);
    }
  });
})();

// ===== 角色測驗：題庫（每天依日期切換其中一套，每套都涵蓋 15 位角色各 3 次）=====
var QUESTION_SETS = [
  [
    { q: "朋友或夥伴遇到難關求助你，你會：", options: [{char:"chenjialuo", text:"顧全大局，先想辦法找出各方都能接受的方案"}, {char:"hufei", text:"二話不說，先站出來幫忙再說"}, {char:"diyun", text:"默默把答應的事做到底，再委屈也不喊一聲"}, {char:"qiaofeng", text:"扛下來，該出面就出面，絕不閃躲"}, {char:"duanyu", text:"好言相勸，盡量不讓任何一方受傷"}] },
    { q: "新環境讓你感到陌生又緊張，你會：", options: [{char:"xuzhu", text:"先不多想，隨遇而安，船到橋頭自然直"}, {char:"guojing", text:"踏踏實實從頭學起，笨一點沒關係"}, {char:"liwenxiu", text:"安靜觀察，把心事都放在心底"}, {char:"weixiaobao", text:"先摸清楚誰是誰，見人說人話"}, {char:"lingfuchong", text:"隨性地融入，不給自己太多壓力"}] },
    { q: "面對一份說不清楚規則的任務，你會：", options: [{char:"yangguo", text:"按自己認定的方式做，不理會外界的評判"}, {char:"shipotian", text:"老實照著心裡覺得對的方式去做"}, {char:"zhangwuji", text:"心軟地先顧全每個人的感受，再慢慢拿主意"}, {char:"yuanchengzhi", text:"沉住氣，按部就班完成該做的事"}, {char:"aqing", text:"專心把自己該做的一件事做到極致，其他不多理會"}] },
    { q: "遇到不公平的待遇，你的第一反應是：", options: [{char:"chenjialuo", text:"先忍一時，謀定而後動"}, {char:"xuzhu", text:"運氣不好就不好，先接受再說"}, {char:"yangguo", text:"當場就要討個說法，絕不忍氣吞聲"}, {char:"liwenxiu", text:"默默記在心裡，不輕易表露情緒"}, {char:"yuanchengzhi", text:"冷靜分析，找對的時機再處理"}] },
    { q: "團隊合作時，你通常扮演的角色是：", options: [{char:"hufei", text:"衝在前面扛責任的那一個"}, {char:"guojing", text:"把基礎工作做得最紮實的那一個"}, {char:"shipotian", text:"單純聽指揮、認真把事做好的那一個"}, {char:"weixiaobao", text:"負責搞定人際關係、潤滑全場的那一個"}, {char:"aqing", text:"專注做好自己負責的那一塊，不太需要人盯"}] },
    { q: "被最信任的人誤解，你會：", options: [{char:"diyun", text:"默默承受，相信時間會證明一切"}, {char:"qiaofeng", text:"把事實攤開來講清楚，絕不含糊"}, {char:"duanyu", text:"耐心解釋，希望對方能理解自己"}, {char:"lingfuchong", text:"一笑置之，懶得花力氣辯解"}, {char:"zhangwuji", text:"難過但還是選擇原諒，念著過去的情分"}] },
    { q: "如果可以選一種理想的生活方式，你會選：", options: [{char:"chenjialuo", text:"身負使命、為大局奔走的生活"}, {char:"weixiaobao", text:"左右逢源、過得輕鬆自在的生活"}, {char:"zhangwuji", text:"身邊圍繞著在乎的人、彼此牽絆的生活"}, {char:"aqing", text:"一個人安靜鑽研，把一件事做到極致的生活"}, {char:"duanyu", text:"隨心所欲、談一場轟轟烈烈戀愛的生活"}] },
    { q: "遇到比自己厲害很多的對手，你會：", options: [{char:"hufei", text:"硬著頭皮也要拚一次，絕不退縮"}, {char:"lingfuchong", text:"輸就輸，灑脫地認了，下次再來"}, {char:"shipotian", text:"老實面對，繼續照自己的步調努力"}, {char:"xuzhu", text:"緊張歸緊張，但莫名其妙總能化險為夷"}, {char:"diyun", text:"咬牙苦練，把差距一點一點補回來"}] },
    { q: "回顧這一路走來，你最珍惜的是：", options: [{char:"qiaofeng", text:"那些一起扛過風雨、講義氣的兄弟"}, {char:"guojing", text:"一步一步紮實走過來的每一步"}, {char:"liwenxiu", text:"一個人默默守著的、深埋心底的感情"}, {char:"yangguo", text:"那些愛得轟轟烈烈、不後悔的決定"}, {char:"yuanchengzhi", text:"自己始終沒有偏離過的初衷"}] }
  ],
  [
    { q: "跟很久不見的老朋友重逢，你通常是：", options: [{char:"chenjialuo", text:"先聊近況，謹慎觀察對方有沒有變"}, {char:"hufei", text:"直接給個大大的擁抱，熱情迎上去"}, {char:"diyun", text:"靦腆地笑笑，話不多但心裡很開心"}, {char:"qiaofeng", text:"直接約酒，說說這些年扛過的事"}, {char:"duanyu", text:"滔滔不絕地分享彼此的近況，生怕冷場"}] },
    { q: "收到一份超出預期的禮物，你會：", options: [{char:"xuzhu", text:"受寵若驚，覺得自己何德何能"}, {char:"guojing", text:"老老實實道謝，想著以後要怎麼回報"}, {char:"liwenxiu", text:"安靜收下，但心裡記了很久"}, {char:"weixiaobao", text:"嘴上說使不得，手早就收下了"}, {char:"lingfuchong", text:"開心收下，但不會放在心上太久"}] },
    { q: "被要求在很短時間內做決定，你會：", options: [{char:"yangguo", text:"憑直覺，想都不想就決定"}, {char:"shipotian", text:"照心裡第一個念頭去做"}, {char:"zhangwuji", text:"猶豫再三，但還是會顧慮所有人"}, {char:"yuanchengzhi", text:"快速權衡利弊，冷靜下決定"}, {char:"aqing", text:"只看跟自己目標有沒有關係，其餘不管"}] },
    { q: "假日沒有任何安排，你會選擇：", options: [{char:"chenjialuo", text:"找朋友聚聚，順便聊聊彼此計畫"}, {char:"xuzhu", text:"隨便啦，到時候再看心情"}, {char:"yangguo", text:"想去哪就去哪，不受拘束"}, {char:"liwenxiu", text:"一個人安靜待著，整理自己的思緒"}, {char:"yuanchengzhi", text:"做點對未來有幫助的事"}] },
    { q: "被要求學一項全新的技能，你會：", options: [{char:"hufei", text:"直接下場硬練，邊做邊學"}, {char:"guojing", text:"從最基本的開始，一步一步紮實學"}, {char:"shipotian", text:"照著教的老實練，不多問為什麼"}, {char:"weixiaobao", text:"先問有沒有捷徑，能偷懶就偷懶"}, {char:"aqing", text:"專心鑽研到會為止，其他先放一邊"}] },
    { q: "朋友跟你借錢，你會：", options: [{char:"diyun", text:"二話不說借，就算之後被辜負也認了"}, {char:"qiaofeng", text:"借，但話會講清楚，該還的要還"}, {char:"duanyu", text:"不好意思拒絕，通常都會借"}, {char:"lingfuchong", text:"看交情，借了就不太計較"}, {char:"zhangwuji", text:"猶豫很久，但最後還是心軟借了"}] },
    { q: "理想的週末生活是：", options: [{char:"chenjialuo", text:"跟重要的人一起規劃點什麼"}, {char:"weixiaobao", text:"到處走走，認識新朋友"}, {char:"zhangwuji", text:"陪在乎的人身邊，哪都好"}, {char:"aqing", text:"一個人專心做自己的事"}, {char:"duanyu", text:"浪漫地談場戀愛，什麼都不想"}] },
    { q: "面對突如其來的意外，你通常：", options: [{char:"hufei", text:"立刻衝上前處理，不多想後果"}, {char:"lingfuchong", text:"冷靜下來，船到橋頭自然直"}, {char:"shipotian", text:"照著直覺，一步一步處理"}, {char:"xuzhu", text:"嚇一跳，但意外地總能化險為夷"}, {char:"diyun", text:"默默承受，自己想辦法扛過去"}] },
    { q: "你希望被別人記得的是：", options: [{char:"qiaofeng", text:"講義氣、靠得住的人"}, {char:"guojing", text:"腳踏實地、值得信任的人"}, {char:"liwenxiu", text:"深情、始終如一的人"}, {char:"yangguo", text:"敢愛敢恨、活得真實的人"}, {char:"yuanchengzhi", text:"正直、不偏離初衷的人"}] }
  ],
  [
    { q: "被指派一個棘手的新任務，你的反應是：", options: [{char:"chenjialuo", text:"先規劃好步驟，再一步步推進"}, {char:"hufei", text:"直接接下，邊做邊想辦法"}, {char:"diyun", text:"默默接受，認份把它做完"}, {char:"qiaofeng", text:"扛起來，絕不推託"}, {char:"duanyu", text:"有點慌，但還是會盡力完成"}] },
    { q: "別人對你有所誤解，你的態度是：", options: [{char:"xuzhu", text:"隨他去吧，日子還是要過"}, {char:"guojing", text:"用行動證明，不多解釋"}, {char:"liwenxiu", text:"悶在心裡，不太會主動澄清"}, {char:"weixiaobao", text:"想辦法圓過去，場面不要難看"}, {char:"lingfuchong", text:"一笑置之，懶得計較"}] },
    { q: "面對人生的重大抉擇，你會：", options: [{char:"yangguo", text:"跟著心裡最想要的走"}, {char:"shipotian", text:"憑直覺，不想太複雜"}, {char:"zhangwuji", text:"考慮每個人的感受再決定"}, {char:"yuanchengzhi", text:"理性分析，謀定而後動"}, {char:"aqing", text:"只問這個選擇值不值得投入"}] },
    { q: "累積已久的壓力終於爆發，你會：", options: [{char:"chenjialuo", text:"找信任的人談談，整理思緒"}, {char:"xuzhu", text:"嘆口氣，船到橋頭自然直"}, {char:"yangguo", text:"直接發洩出來，不憋著"}, {char:"liwenxiu", text:"一個人默默消化"}, {char:"yuanchengzhi", text:"冷靜下來，自己找方法調適"}] },
    { q: "跟人起了爭執，你通常：", options: [{char:"hufei", text:"據理力爭，絕不退讓"}, {char:"guojing", text:"說不過別人，但立場不會變"}, {char:"shipotian", text:"不太會吵，就安靜堅持自己對的"}, {char:"weixiaobao", text:"先讓一步，找機會再圓回來"}, {char:"aqing", text:"懶得吵，堅持做自己認為對的事就好"}] },
    { q: "有人向你傾訴煩惱，你會：", options: [{char:"diyun", text:"靜靜聽著，陪他把情緒走完"}, {char:"qiaofeng", text:"直接幫忙想辦法解決問題"}, {char:"duanyu", text:"耐心聽完，盡量安慰對方"}, {char:"lingfuchong", text:"陪他喝一杯，不給太多建議"}, {char:"zhangwuji", text:"跟著心疼，忍不住想幫忙到底"}] },
    { q: "如果能擁有一種特質，你會選：", options: [{char:"chenjialuo", text:"洞察全局的智慧"}, {char:"weixiaobao", text:"左右逢源的好人緣"}, {char:"zhangwuji", text:"讓人安心依靠的包容力"}, {char:"aqing", text:"把一件事做到極致的專注力"}, {char:"duanyu", text:"不顧一切去愛的勇氣"}] },
    { q: "遇到瓶頸、進度卡住時，你會：", options: [{char:"hufei", text:"硬著頭皮衝過去再說"}, {char:"lingfuchong", text:"先放一邊，休息夠了再回來"}, {char:"shipotian", text:"照原本的步調，慢慢磨"}, {char:"xuzhu", text:"換個方式試試，說不定會有轉機"}, {char:"diyun", text:"咬牙苦撐，直到真正突破為止"}] },
    { q: "你認為最珍貴的特質是：", options: [{char:"qiaofeng", text:"講義氣，說到做到"}, {char:"guojing", text:"踏實，不投機取巧"}, {char:"liwenxiu", text:"深情，始終如一"}, {char:"yangguo", text:"真性情，活得坦蕩"}, {char:"yuanchengzhi", text:"正直，不忘初衷"}] }
  ]
];

var EMPTY_SCORES = { chenjialuo: 0, hufei: 0, diyun: 0, qiaofeng: 0, duanyu: 0, xuzhu: 0, guojing: 0, liwenxiu: 0, weixiaobao: 0, lingfuchong: 0, yangguo: 0, shipotian: 0, zhangwuji: 0, yuanchengzhi: 0, aqing: 0 };

var quizQuestionsEl = document.getElementById('quizQuestions');
var progressEl = document.querySelector('[data-progress]');
var totalEl = document.querySelector('[data-total]');
var resultEls = document.querySelectorAll('.quiz-result');
var restartBtn = document.querySelector('.quiz-restart');
var quizBox = document.querySelector('.quiz-box');

var todaysQuestions = QUESTION_SETS[DAY_INDEX % QUESTION_SETS.length];
var steps = [];
var currentStep = 0;
var scores = Object.assign({}, EMPTY_SCORES);

function renderQuiz() {
  quizQuestionsEl.innerHTML = '';
  steps = [];
  if (totalEl) totalEl.textContent = String(todaysQuestions.length);
  todaysQuestions.forEach(function (item, i) {
    var stepEl = document.createElement('div');
    stepEl.className = 'quiz-question' + (i === 0 ? ' active' : '');
    stepEl.setAttribute('data-step', String(i + 1));

    var qEl = document.createElement('p');
    qEl.className = 'quiz-q';
    qEl.textContent = item.q;
    stepEl.appendChild(qEl);

    var optsWrap = document.createElement('div');
    optsWrap.className = 'quiz-options';
    item.options.forEach(function (opt) {
      var btn = document.createElement('button');
      btn.className = 'quiz-opt';
      btn.setAttribute('data-char', opt.char);
      btn.textContent = opt.text;
      btn.addEventListener('click', function () { handleAnswer(opt.char); });
      optsWrap.appendChild(btn);
    });
    stepEl.appendChild(optsWrap);

    quizQuestionsEl.appendChild(stepEl);
    steps.push(stepEl);
  });
}

function resetQuiz() {
  currentStep = 0;
  scores = Object.assign({}, EMPTY_SCORES);
  resultEls.forEach(function (el) { el.hidden = true; });
  restartBtn.hidden = true;
  renderQuiz();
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

function handleAnswer(char) {
  if (scores.hasOwnProperty(char)) scores[char]++;

  currentStep++;
  if (currentStep < steps.length) {
    steps.forEach(function (s, i) { s.classList.toggle('active', i === currentStep); });
    progressEl.textContent = String(currentStep + 1);
  } else {
    showResult();
  }
}

renderQuiz();

if (restartBtn) {
  restartBtn.addEventListener('click', resetQuiz);
}


// ===== 武俠掌櫃多招式互動系統（方案一：CSS 狀態切換＋特效＋台詞連動） =====
(function setupMasterMoves() {
  var stage = document.getElementById('masterInteractiveStage');
  if (!stage) return;

  var badgeEl = document.getElementById('moveBadge');
  var bubbleEl = document.getElementById('masterBubble');
  var moveBtns = stage.querySelectorAll('.move-btn');

  var MOVES = [
    {
      id: 'slash',
      className: 'move-slash',
      badge: '力劈華山',
      bubble: '棒打雙犬！先抓重點，別跟制度硬碰硬。',
      duration: 980
    },
    {
      id: 'spin',
      className: 'move-spin',
      badge: '撥狗朝天',
      bubble: '以柔克剛！職場太極，化險為夷。',
      duration: 1120
    },
    {
      id: 'jump',
      className: 'move-jump',
      badge: '飛龍在天',
      bubble: '跳出框框！站高一點，格局自然打開。',
      duration: 1180
    },
    {
      id: 'charge',
      className: 'move-charge',
      badge: '乾坤聚氣',
      bubble: '內力已滿！穩住心神，不內耗才是真高手。',
      duration: 1220
    }
  ];

  var ALL_MOVE_CLASSES = MOVES.map(function (m) { return m.className; });
  var currentIndex = -1;
  var idleTimer = null;
  var introTimers = [];

  function clearIntroTimers() {
    introTimers.forEach(function (t) { clearTimeout(t); });
    introTimers = [];
  }

  function showBubble(text) {
    if (!bubbleEl) return;
    bubbleEl.classList.remove('is-visible');
    void bubbleEl.offsetWidth;
    bubbleEl.textContent = text;
    bubbleEl.classList.add('is-visible');
  }

  function setActiveButton(moveId) {
    moveBtns.forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-move') === moveId);
    });
  }

  function playMoveByIndex(index, customBubble) {
    var move = MOVES[index];
    if (!move) return;
    currentIndex = index;

    clearTimeout(idleTimer);
    stage.classList.remove('is-idle');
    ALL_MOVE_CLASSES.forEach(function (cls) { stage.classList.remove(cls); });
    if (badgeEl) badgeEl.classList.remove('is-pop');

    // 強制 reflow 讓同一招連點時也能從頭重播
    void stage.offsetWidth;

    stage.classList.add(move.className);
    setActiveButton(move.id);

    if (badgeEl) {
      badgeEl.textContent = move.badge;
      badgeEl.classList.add('is-pop');
    }

    if (customBubble !== false) {
      showBubble(typeof customBubble === 'string' ? customBubble : move.bubble);
    }

    idleTimer = setTimeout(function () {
      stage.classList.remove(move.className);
      stage.classList.add('is-idle');
    }, move.duration);
  }

  function playMoveById(moveId) {
    for (var i = 0; i < MOVES.length; i++) {
      if (MOVES[i].id === moveId) {
        playMoveByIndex(i);
        return;
      }
    }
  }

  // 點擊底部招式按鈕：直接施展指定招式
  moveBtns.forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      clearIntroTimers();
      playMoveById(btn.getAttribute('data-move'));
    });
  });

  // 點擊人物舞台：依序施展下一招
  stage.addEventListener('click', function (e) {
    if (e.target.closest('.float-pill') || e.target.closest('.move-dock')) return;
    clearIntroTimers();
    var nextIndex = (currentIndex + 1) % MOVES.length;
    playMoveByIndex(nextIndex);
  });

  // 開場三連招示範（劈 -> 旋 -> 氣），結束後進入待機並顯示歡迎台詞
  introTimers.push(setTimeout(function () { playMoveByIndex(0, false); }, 250));
  introTimers.push(setTimeout(function () { playMoveByIndex(1, false); }, 1280));
  introTimers.push(setTimeout(function () { playMoveByIndex(3, false); }, 2450));
  introTimers.push(setTimeout(function () {
    showBubble('今日內力已滿，點掌櫃或下方招式拆招！');
  }, 3700));
})();

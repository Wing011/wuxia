// ===== 工具：取得「今天」的連續日曆日索引（本地時區，跨月／閏年皆嚴格連續 +1）=====
function getDayIndex() {
  var d = new Date();
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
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

// ===== 角色測驗：題庫（共 6 套 54 題，每個題槽對應固定 5 位角色，確保每日抽出的 9 題涵蓋 15 位角色各 3 次）=====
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
  ],
  [
    { q: "公司群組突然傳出緊急狀況，你的第一動作是：", options: [{char:"chenjialuo", text:"先釐清影響範圍與利害關係，再統一對外說法"}, {char:"hufei", text:"立刻跳出來接手處理，先把火撲滅再說"}, {char:"diyun", text:"安靜把沒人想接的善後工作默默做完"}, {char:"qiaofeng", text:"直接扛下指揮責任，讓大家別慌"}, {char:"duanyu", text:"先安撫群組裡緊張的同事，避免大家互相指責"}] },
    { q: "參加一場幾乎沒熟人的聚會，你會：", options: [{char:"xuzhu", text:"找個角落吃東西，順其自然看誰來搭話"}, {char:"guojing", text:"禮貌跟每個人點頭打招呼，老實坐著聽大家聊"}, {char:"liwenxiu", text:"靜靜待在邊緣觀察，心裡想著什麼時候能離開"}, {char:"weixiaobao", text:"十分鐘內就跟全場混熟，連主辦人都變好朋友"}, {char:"lingfuchong", text:"拿杯飲料隨意走走，聊得來就多聊，聊不來就算了"}] },
    { q: "臨時被通知明天就要上台簡報，你會：", options: [{char:"yangguo", text:"照自己最有感覺的角度直接講，不照公版套路"}, {char:"shipotian", text:"把重點老老實實整理好，照自己理解的說出來"}, {char:"zhangwuji", text:"先問問大家希望看到什麼內容，盡量滿足各方"}, {char:"yuanchengzhi", text:"冷靜列出大綱與備案，確保流程萬無一失"}, {char:"aqing", text:"挑出最核心的一個亮點磨到極致，其他精簡帶過"}] },
    { q: "你在社群上看到有人陰陽怪氣影射你，你會：", options: [{char:"chenjialuo", text:"先截圖留存、觀察風向，不輕易在公開場合失態"}, {char:"xuzhu", text:"心想算了，滑過去當沒看到比較省心"}, {char:"yangguo", text:"直接正面回嗆或封鎖，絕不委屈自己吞下去"}, {char:"liwenxiu", text:"什麼都不回，但心裡會默默把這個人疏遠"}, {char:"yuanchengzhi", text:"確認事實後私下理性溝通，不讓小事擴大"}] },
    { q: "一起規劃出國自由行時，你最常負責：", options: [{char:"hufei", text:"當領隊帶頭衝，遇到迷路或突發狀況立刻搞定"}, {char:"guojing", text:"把交通、票券、時間表一項一項核對到滴水不漏"}, {char:"shipotian", text:"大家排什麼我都配合，幫忙提行李、跑腿最可靠"}, {char:"weixiaobao", text:"找隱藏美食、跟店員殺價、把氣氛炒熱到最高點"}, {char:"aqing", text:"專心研究其中一個必去景點，其他隨大家安排"}] },
    { q: "好朋友臨時放你鴿子，你心裡的真實反應是：", options: [{char:"diyun", text:"嘴上說沒關係，自己一個人默默把原本的行程走完"}, {char:"qiaofeng", text:"直接問清楚原因，有急事就幫忙，沒事下次要補請"}, {char:"duanyu", text:"擔心對方是不是遇到什麼麻煩，反而先關心他"}, {char:"lingfuchong", text:"正好賺到一個人的自由時間，去喝杯咖啡逛逛"}, {char:"zhangwuji", text:"雖然有點失落，但對方一道歉馬上就心軟原諒"}] },
    { q: "如果突然多出一筆意外獎金，你最想拿來：", options: [{char:"chenjialuo", text:"做好配置，一部分存起來，一部分投資長遠目標"}, {char:"weixiaobao", text:"先請身邊好友吃頓好的，順便犒賞自己一波"}, {char:"zhangwuji", text:"買禮物送給家人和在乎的人，大家開心最重要"}, {char:"aqing", text:"拿去升級自己最熱愛的那項興趣或專業裝備"}, {char:"duanyu", text:"立刻訂機票，來一場說走就走的浪漫旅行"}] },
    { q: "工作表現被拿來跟同期比較，你會：", options: [{char:"hufei", text:"激起鬥志，正面迎戰把成績拚上去"}, {char:"lingfuchong", text:"笑笑帶過，每個人走的路不同，沒必要跟著內耗"}, {char:"shipotian", text:"不太懂比較的意義，繼續低頭把手上的事做好"}, {char:"xuzhu", text:"雖然覺得壓力大，但照平常心做反而常常有好運"}, {char:"diyun", text:"把不足的地方記下來，下班默默加倍練習補齊"}] },
    { q: "如果人生可以重來一次，你最不會後悔的是：", options: [{char:"qiaofeng", text:"每一次為了朋友與道義挺身而出的瞬間"}, {char:"guojing", text:"那些看起來很笨、卻一步步走穩的努力"}, {char:"liwenxiu", text:"曾經全心全意喜歡過一個人的純粹"}, {char:"yangguo", text:"沒有為了迎合別人而改變真實的自己"}, {char:"yuanchengzhi", text:"在誘惑面前依然守住原則的決定"}] }
  ],
  [
    { q: "餐廳點餐時大家意見分歧，你通常會：", options: [{char:"chenjialuo", text:"綜合大家的忌口與預算，提出折衷菜單拍板"}, {char:"hufei", text:"乾脆點兩道招牌大家一起分，別再糾結了"}, {char:"diyun", text:"說自己吃什麼都可以，默默配合最後的決定"}, {char:"qiaofeng", text:"豪爽點完大家愛吃的，不夠再加點不用客氣"}, {char:"duanyu", text:"認真傾聽每個人的偏好，想幫每個人都點到喜歡的"}] },
    { q: "換到一個全新的工作領域，前三個月你會：", options: [{char:"xuzhu", text:"先跟著前輩做，不懂就問，抱著平常心邊走邊看"}, {char:"guojing", text:"把所有操作手冊跟筆記抄滿，每天下班反覆複習"}, {char:"liwenxiu", text:"安靜觀察辦公室文化，先不急著表現自己"}, {char:"weixiaobao", text:"先搞懂各部門誰說了算，把人脈橋樑搭好"}, {char:"lingfuchong", text:"保持輕鬆心態，用自己的節奏慢慢摸出門道"}] },
    { q: "主管給了一個模糊的大方向就要你交提案，你會：", options: [{char:"yangguo", text:"直接端出最有個性的版本，讓主管眼前一亮"}, {char:"shipotian", text:"照最直覺合理的方式做出來，再依回饋調整"}, {char:"zhangwuji", text:"多做兩三個不同風格的版本，怕漏掉誰的期待"}, {char:"yuanchengzhi", text:"先回頭確認目標與指標，確認無誤再動工"}, {char:"aqing", text:"挑一個最關鍵的切入點做到極致，不鋪張浪費"}] },
    { q: "排隊時有人明目張膽插隊，你會：", options: [{char:"chenjialuo", text:"請店員或現場人員依規矩處理，避免無謂衝突"}, {char:"xuzhu", text:"皺個眉頭但想說算了，多等兩分鐘不值得生氣"}, {char:"yangguo", text:"直接開口叫對方排到後面去，絕不慣著這種人"}, {char:"liwenxiu", text:"心裡很不高興，但不太會當場大聲爭執"}, {char:"yuanchengzhi", text:"語氣平穩但堅定地提醒對方隊伍從後面排起"}] },
    { q: "專案快到死線卻發現有個大漏洞，你會：", options: [{char:"hufei", text:"挽起袖子通宵搶修，說什麼也要在期限前扛下來"}, {char:"guojing", text:"從頭逐行檢查確認根因，確保修好不會再出錯"}, {char:"shipotian", text:"聽從分工把負責的部分老實補齊，不慌不亂"}, {char:"weixiaobao", text:"一邊請團隊救火，一邊去跟窗口溝通爭取緩衝時間"}, {char:"aqing", text:"立刻鎖定最致命的那個點精準修掉，其餘先不動"}] },
    { q: "深夜接到朋友打來哭訴失戀，你會：", options: [{char:"diyun", text:"不掛電話安靜陪到天亮，就算自己明天要早起"}, {char:"qiaofeng", text:"直接出門找他吃宵夜，拍拍他肩膀說有我在"}, {char:"duanyu", text:"溫柔安慰他、幫他分析對方哪裡不懂得珍惜"}, {char:"lingfuchong", text:"陪他喝兩杯聊點輕鬆的，笑一笑明天又是好漢"}, {char:"zhangwuji", text:"聽得比他還難過，忍不住一路幫他想怎麼挽回或走出"}] },
    { q: "如果能開一間屬於自己的小店，你會想開：", options: [{char:"chenjialuo", text:"有理念、能凝聚同好交流的質感茶館或書店"}, {char:"weixiaobao", text:"人聲鼎沸、三教九流都愛來串門子的熱鬧酒館"}, {char:"zhangwuji", text:"溫暖療癒、讓熟客像回家一樣放鬆的深夜食堂"}, {char:"aqing", text:"一天只賣一樣招牌、做到無人能敵的職人小店"}, {char:"duanyu", text:"風景絕美、充滿花香與浪漫氣氛的秘密咖啡廳"}] },
    { q: "嘗試新事物第一次就失敗了，你的反應是：", options: [{char:"hufei", text:"不服輸，立刻再來一次直到成功為止"}, {char:"lingfuchong", text:"哈哈一笑，反正體驗過了，下次換個方式玩"}, {char:"shipotian", text:"沒想太多，覺得本來就該多練幾次，繼續做"}, {char:"xuzhu", text:"覺得自己果然不太行，結果隨手再試一次竟然過了"}, {char:"diyun", text:"把失敗記在心裡，安靜地一次又一次苦練到會"}] },
    { q: "你最欣賞哪一種人？", options: [{char:"qiaofeng", text:"關鍵時刻絕不掉鏈子、有擔當的人"}, {char:"guojing", text:"言行一致、默默把大事做成的人"}, {char:"liwenxiu", text:"溫柔內斂、把感情看得很重的人"}, {char:"yangguo", text:"不被世俗綁架、活出自我的人"}, {char:"yuanchengzhi", text:"頭腦清楚、守得住底線的人"}] }
  ],
  [
    { q: "看到兩個朋友因為誤會快吵起來了，你會：", options: [{char:"chenjialuo", text:"先各自帶開冷靜，再居中協調把話說開"}, {char:"hufei", text:"直接站到中間喊停，有話當面一次講明白"}, {char:"diyun", text:"在旁邊默默倒茶打圓場，怕誰受傷"}, {char:"qiaofeng", text:"拍桌說一句公道話，誰理虧就直說別傷和氣"}, {char:"duanyu", text:"苦口婆心幫雙方說好話，真心希望他們和好"}] },
    { q: "連假前一天突然下起大雨打亂計畫，你會：", options: [{char:"xuzhu", text:"那就順勢在家睡到自然醒，也很舒服"}, {char:"guojing", text:"照備案換成室內行程，該做的事還是照常完成"}, {char:"liwenxiu", text:"聽著雨聲泡杯茶看書，享受安靜的獨處時光"}, {char:"weixiaobao", text:"馬上揪附近朋友改約室內桌遊或火鍋局"}, {char:"lingfuchong", text:"撐把傘隨興走進路邊小店，走到哪算哪"}] },
    { q: "面對一份高薪但你不認同理念的工作邀約，你會：", options: [{char:"yangguo", text:"果斷拒絕，違背自己心意的事給再多錢也不做"}, {char:"shipotian", text:"覺得心裡怪怪的就不去，聽從最單純的直覺"}, {char:"zhangwuji", text:"反覆糾結，擔心拒絕會不會讓推薦人不好做"}, {char:"yuanchengzhi", text:"冷靜評估長期代價與原則，不為短期利益妥協"}, {char:"aqing", text:"只看能不能讓我專心精進本事，不合就直接略過"}] },
    { q: "發現自己辛苦做的成果被別人拿去邀功，你會：", options: [{char:"chenjialuo", text:"不動聲色補上關鍵紀錄，讓高層自然看見真相"}, {char:"xuzhu", text:"雖然有點無奈，但想著反正能力在自己身上就算了"}, {char:"yangguo", text:"當場把證據亮出來，絕不讓對方佔這個便宜"}, {char:"liwenxiu", text:"不吵不鬧，但從此對這個人徹底關上心門"}, {char:"yuanchengzhi", text:"整理好工作紀錄，冷靜找主管還原事情經過"}] },
    { q: "如果要組隊參加一場比賽，你最常被推舉去：", options: [{char:"hufei", text:"當先鋒打頭陣，關鍵局由你上場搶分"}, {char:"guojing", text:"守住最穩固的防線，當全隊最安心的後盾"}, {char:"shipotian", text:"負責執行核心任務，交代什麼就能確實做到"}, {char:"weixiaobao", text:"負責情報蒐集、臨場應變跟擾亂對手節奏"}, {char:"aqing", text:"當秘密王牌，專注練好一記必殺技定勝負"}] },
    { q: "如果一段關係走到盡頭，你的告別方式通常是：", options: [{char:"diyun", text:"安靜退場，把委屈留給自己，不說對方壞話"}, {char:"qiaofeng", text:"乾乾脆脆說清楚，好聚好散絕不拖泥帶水"}, {char:"duanyu", text:"真心祝福對方幸福，即使自己還捨不得"}, {char:"lingfuchong", text:"舉杯敬過去一場相識，轉身灑脫繼續往前走"}, {char:"zhangwuji", text:"雖然知道該放手，卻還是忍不住頻頻回頭掛念"}] },
    { q: "朋友聚會聊到未來夢想，你脫口而出的是：", options: [{char:"chenjialuo", text:"想做出一番真正能影響很多人的事業"}, {char:"weixiaobao", text:"財富自由、吃喝玩樂、每天過得開心最重要"}, {char:"zhangwuji", text:"希望家人朋友平安健康，大家常聚在一起"}, {char:"aqing", text:"在自己喜歡的領域裡做到頂尖，無愧於心"}, {char:"duanyu", text:"和深愛的人看遍世界風景，活得像首詩"}] },
    { q: "同時有三件急事壓過來，你會怎麼處理？", options: [{char:"hufei", text:"先挑最難搞的那件硬啃下來，剩下的就輕鬆了"}, {char:"lingfuchong", text:"深呼吸喝口水，別被急事嚇到，一件件慢慢來"}, {char:"shipotian", text:"不管有多急，先把手邊第一件老實做完再做下一件"}, {char:"xuzhu", text:"雖然手忙腳亂，但總能在最後關頭剛好都接上"}, {char:"diyun", text:"不抱怨不喊累，默默加班把三件事全部扛完"}] },
    { q: "走到人生下半場，你希望別人怎麼評價你？", options: [{char:"qiaofeng", text:"這輩子頂天立地，從沒辜負過身邊人"}, {char:"guojing", text:"一生誠懇踏實，做人做事都讓人敬佩"}, {char:"liwenxiu", text:"心裡有光，始終守著自己最珍視的情感"}, {char:"yangguo", text:"活得轟轟烈烈，從頭到尾都忠於自己"}, {char:"yuanchengzhi", text:"清白正直，走過風雨依然初心不改"}] }
  ]
];

var EMPTY_SCORES = { chenjialuo: 0, hufei: 0, diyun: 0, qiaofeng: 0, duanyu: 0, xuzhu: 0, guojing: 0, liwenxiu: 0, weixiaobao: 0, lingfuchong: 0, yangguo: 0, shipotian: 0, zhangwuji: 0, yuanchengzhi: 0, aqing: 0 };

// ===== 工具：依日期種子產生穩定偽亂數（Mulberry32）=====
function createSeededRandom(seed) {
  var a = seed >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) >>> 0;
    var t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleWithRng(arr, rng) {
  var copy = arr.slice();
  for (var i = copy.length - 1; i > 0; i--) {
    var j = Math.floor(rng() * (i + 1));
    var tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

function getEpochPermutation(epoch, slotIdx, numSets) {
  var indices = [];
  for (var i = 0; i < numSets; i++) indices.push(i);
  var rng = createSeededRandom(epoch * 7919 + slotIdx * 977 + 17);
  return shuffleWithRng(indices, rng);
}

function getSlotPickForDay(dayIdx, slotIdx, numSets) {
  var epoch = Math.floor(dayIdx / numSets);
  var pos = ((dayIdx % numSets) + numSets) % numSets;
  var perm = getEpochPermutation(epoch, slotIdx, numSets);

  // 確保跨週期邊界（昨天是上一週期最後一天、今天是新週期第一天）也絕不重複
  if (numSets > 2) {
    var prevPerm = getEpochPermutation(epoch - 1, slotIdx, numSets);
    if (perm[0] === prevPerm[numSets - 1]) {
      var tmp = perm[0];
      perm[0] = perm[1];
      perm[1] = tmp;
    }
  }
  return perm[pos];
}

// ===== 產生「今日限定」9 題：每個題槽跨題組輪洗抽題（保證相鄰兩天 0 題重複）＋ 題序與選項洗牌 =====
function buildDailyQuestions(dayIdx) {
  var numSets = QUESTION_SETS.length;
  var numSlots = QUESTION_SETS[0].length;
  var dailyRng = createSeededRandom(dayIdx * 4099 + 73);
  var picked = [];

  for (var slot = 0; slot < numSlots; slot++) {
    var setIdx = getSlotPickForDay(dayIdx, slot, numSets);
    var src = QUESTION_SETS[setIdx][slot];
    picked.push({
      q: src.q,
      options: shuffleWithRng(src.options, dailyRng)
    });
  }

  return shuffleWithRng(picked, dailyRng);
}

var quizQuestionsEl = document.getElementById('quizQuestions');
var progressEl = document.querySelector('[data-progress]');
var totalEl = document.querySelector('[data-total]');
var resultEls = document.querySelectorAll('.quiz-result');
var restartBtn = document.querySelector('.quiz-restart');
var quizBox = document.querySelector('.quiz-box');

var todaysQuestions = buildDailyQuestions(DAY_INDEX);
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
  var keys = Object.keys(scores);
  var best = -1;
  var tied = [];
  keys.forEach(function (key) {
    if (scores[key] > best) {
      best = scores[key];
      tied = [key];
    } else if (scores[key] === best) {
      tied.push(key);
    }
  });
  var winner = tied.length > 0 ? tied[DAY_INDEX % tied.length] : 'guojing';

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


// ===== 武俠掌櫃 60fps 物理節奏多招式引擎（方案一升級版：預備蓄力→爆發→慣性回彈→無縫呼吸） =====
(function setupMasterMoves() {
  var stage = document.getElementById('masterInteractiveStage');
  if (!stage) return;

  var bodyEl = stage.querySelector('.master-body');
  var armEl = stage.querySelector('.master-arm');
  var badgeEl = document.getElementById('moveBadge');
  var bubbleEl = document.getElementById('masterBubble');
  var moveBtns = stage.querySelectorAll('.move-btn');

  var MOVES = [
    {
      id: 'slash',
      className: 'move-slash',
      badge: '力劈華山',
      bubble: '棒打雙犬！先抓重點，別跟制度硬碰硬。',
      duration: 0.94
    },
    {
      id: 'spin',
      className: 'move-spin',
      badge: '撥狗朝天',
      bubble: '以柔克剛！職場太極，化險為夷。',
      duration: 1.16
    },
    {
      id: 'jump',
      className: 'move-jump',
      badge: '飛龍在天',
      bubble: '跳出框框！站高一點，格局自然打開。',
      duration: 1.16
    },
    {
      id: 'charge',
      className: 'move-charge',
      badge: '乾坤聚氣',
      bubble: '內力已滿！穩住心神，不內耗才是真高手。',
      duration: 1.24
    }
  ];

  var ALL_MOVE_CLASSES = MOVES.map(function (m) { return m.className; });
  var currentIndex = -1;
  var activeMove = null;
  var moveElapsed = 0;
  var introTimers = [];
  var lastFrame = performance.now();
  var mouseTiltX = 0;
  var mouseTiltY = 0;

  // 目前狀態（所有數值經由指數阻尼平滑插值，切招或收招絕不卡頓跳幀）
  var cur = {
    bx: 0, by: 0, bRot: 0, bSx: 1, bSy: 1,
    ax: 0, ay: 0, aRot: 0,
    glow: 0
  };

  function lerp(a, b, t) { return a + (b - a) * t; }
  function clamp01(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }
  function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
  function easeInOutCubic(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

  // 多段關鍵影格平滑取樣器
  function sampleTrack(p, keys) {
    if (p <= keys[0][0]) return keys[0][1];
    for (var i = 0; i < keys.length - 1; i++) {
      var k0 = keys[i], k1 = keys[i + 1];
      if (p <= k1[0]) {
        var seg = clamp01((p - k0[0]) / (k1[0] - k0[0]));
        return lerp(k0[1], k1[1], easeInOutCubic(seg));
      }
    }
    return keys[keys.length - 1][1];
  }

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

  function computeTargetPose(nowSec) {
    // 待機自然呼吸 + 竹杖相位延遲（Secondary Motion）+ 滑鼠微視差
    var breathe = Math.sin(nowSec * 2.1);
    var armLag = Math.sin(nowSec * 2.1 - 0.55);
    var target = {
      bx: mouseTiltX * 3.5,
      by: breathe * -4.2 + mouseTiltY * 2.0,
      bRot: breathe * 0.9 + mouseTiltX * 2.2,
      bSx: 1 - breathe * 0.008,
      bSy: 1 + breathe * 0.012,
      ax: mouseTiltX * 4.5,
      ay: armLag * -4.2 + mouseTiltY * 2.0,
      aRot: armLag * 2.8 + mouseTiltX * 3.2,
      glow: 0,
      spinMode: false
    };

    if (!activeMove) return target;

    var p = clamp01(moveElapsed / activeMove.duration);
    var id = activeMove.id;

    if (id === 'slash') {
      // 蓄力後仰 -> 爆發下劈 -> 過衝回彈 -> 柔順收勢
      target.bx   = sampleTrack(p, [[0,0],[0.26,5],[0.48,-8],[0.68,-3],[1,0]]);
      target.by   = sampleTrack(p, [[0,0],[0.26,-7],[0.48,7],[0.66,2],[1,0]]);
      target.bRot = sampleTrack(p, [[0,0],[0.26,4.5],[0.48,-5.5],[0.7,-1.5],[1,0]]);
      target.bSx  = sampleTrack(p, [[0,1],[0.26,0.97],[0.48,1.04],[0.7,0.99],[1,1]]);
      target.bSy  = sampleTrack(p, [[0,1],[0.26,1.03],[0.48,0.96],[0.7,1.01],[1,1]]);
      target.ax   = target.bx;
      target.ay   = target.by;
      target.aRot = sampleTrack(p, [[0,0],[0.26,-42],[0.48,40],[0.64,26],[0.82,6],[1,0]]);
    } else if (id === 'spin') {
      // 沉腰蓄勢 -> 微躍迴旋 720° -> 緩衝收勢
      target.spinMode = true;
      target.bx   = sampleTrack(p, [[0,0],[0.2,3],[0.55,-3],[1,0]]);
      target.by   = sampleTrack(p, [[0,0],[0.18,7],[0.52,-11],[0.82,4],[1,0]]);
      target.bRot = sampleTrack(p, [[0,0],[0.18,3],[0.52,-4],[0.82,2],[1,0]]);
      target.bSx  = sampleTrack(p, [[0,1],[0.18,1.04],[0.52,0.97],[0.82,1.03],[1,1]]);
      target.bSy  = sampleTrack(p, [[0,1],[0.18,0.95],[0.52,1.04],[0.82,0.97],[1,1]]);
      target.ax   = target.bx;
      target.ay   = target.by;
      // 前 15% 小幅蓄力，接著流暢 720° 旋轉
      if (p < 0.15) {
        target.aRot = lerp(0, -24, easeOutCubic(p / 0.15));
      } else {
        target.aRot = lerp(-24, 720, easeInOutCubic((p - 0.15) / 0.85));
      }
    } else if (id === 'jump') {
      // 深蹲壓縮 -> 騰空伸展高舉 -> 加速下劈落地 -> 落地彈性緩衝
      target.bx   = sampleTrack(p, [[0,0],[0.18,2],[0.48,-4],[0.68,-6],[1,0]]);
      target.by   = sampleTrack(p, [[0,0],[0.18,10],[0.45,-46],[0.66,8],[0.8,-4],[1,0]]);
      target.bRot = sampleTrack(p, [[0,0],[0.18,3],[0.45,-4],[0.66,-5],[0.82,1],[1,0]]);
      target.bSx  = sampleTrack(p, [[0,1],[0.18,1.08],[0.45,0.94],[0.66,1.09],[0.82,0.98],[1,1]]);
      target.bSy  = sampleTrack(p, [[0,1],[0.18,0.91],[0.45,1.07],[0.66,0.90],[0.82,1.02],[1,1]]);
      target.ax   = target.bx;
      target.ay   = target.by;
      target.aRot = sampleTrack(p, [[0,0],[0.18,16],[0.45,-56],[0.66,44],[0.8,20],[1,0]]);
    } else if (id === 'charge') {
      // 馬步沉肩微震聚氣 -> 內力爆發舒展 -> 吐氣回穩
      var shake = (p > 0.15 && p < 0.56) ? Math.sin(nowSec * 52) * 2.2 : 0;
      target.bx   = shake;
      target.by   = sampleTrack(p, [[0,0],[0.2,7],[0.52,9],[0.66,-8],[0.84,-2],[1,0]]);
      target.bRot = sampleTrack(p, [[0,0],[0.2,-2],[0.52,2],[0.66,-3],[1,0]]);
      target.bSx  = sampleTrack(p, [[0,1],[0.25,1.05],[0.52,1.06],[0.66,0.96],[1,1]]);
      target.bSy  = sampleTrack(p, [[0,1],[0.25,0.94],[0.52,0.93],[0.66,1.05],[1,1]]);
      target.ax   = target.bx;
      target.ay   = target.by;
      target.aRot = sampleTrack(p, [[0,0],[0.22,-20],[0.52,-24],[0.66,24],[0.84,6],[1,0]]);
      target.glow = sampleTrack(p, [[0,0],[0.2,0.45],[0.54,0.85],[0.68,1],[1,0]]);
    }

    return target;
  }

  function tick(now) {
    var dt = Math.min((now - lastFrame) / 1000, 0.05);
    lastFrame = now;

    if (activeMove) {
      moveElapsed += dt;
      if (moveElapsed >= activeMove.duration) {
        // 旋棍 720° 結束時把目前角度正規化回 0°，避免回轉倒帶
        if (activeMove.id === 'spin') {
          cur.aRot = cur.aRot % 360;
        }
        stage.classList.remove(activeMove.className);
        activeMove = null;
        moveElapsed = 0;
      }
    }

    var target = computeTargetPose(now / 1000);
    // 招式進行中用高響應速度，待機／收尾用柔順阻尼，達成完全無縫銜接
    var smooth = activeMove ? (1 - Math.exp(-22 * dt)) : (1 - Math.exp(-7.5 * dt));

    cur.bx   = lerp(cur.bx, target.bx, smooth);
    cur.by   = lerp(cur.by, target.by, smooth);
    cur.bRot = lerp(cur.bRot, target.bRot, smooth);
    cur.bSx  = lerp(cur.bSx, target.bSx, smooth);
    cur.bSy  = lerp(cur.bSy, target.bSy, smooth);
    cur.ax   = lerp(cur.ax, target.ax, smooth);
    cur.ay   = lerp(cur.ay, target.ay, smooth);
    cur.aRot = target.spinMode ? lerp(cur.aRot, target.aRot, 1 - Math.exp(-26 * dt)) : lerp(cur.aRot, target.aRot, smooth);
    cur.glow = lerp(cur.glow, target.glow, smooth);

    if (bodyEl) {
      bodyEl.style.transform =
        'translate3d(' + cur.bx.toFixed(2) + 'px,' + cur.by.toFixed(2) + 'px,0) ' +
        'rotate(' + cur.bRot.toFixed(2) + 'deg) ' +
        'scale(' + cur.bSx.toFixed(4) + ',' + cur.bSy.toFixed(4) + ')';
      bodyEl.style.filter = cur.glow > 0.02
        ? 'drop-shadow(0 0 ' + (cur.glow * 18).toFixed(1) + 'px rgba(200,62,55,' + (cur.glow * 0.65).toFixed(2) + '))'
        : '';
    }
    if (armEl) {
      armEl.style.transformOrigin = (activeMove && activeMove.id === 'spin') ? '42.5% 50.5%' : '41.5% 51.0%';
      armEl.style.transform =
        'translate3d(' + cur.ax.toFixed(2) + 'px,' + cur.ay.toFixed(2) + 'px,0) ' +
        'rotate(' + cur.aRot.toFixed(2) + 'deg)';
      armEl.style.filter = cur.glow > 0.02
        ? 'drop-shadow(0 0 ' + (cur.glow * 16).toFixed(1) + 'px rgba(217,155,67,' + (cur.glow * 0.75).toFixed(2) + '))'
        : '';
    }

    requestAnimationFrame(tick);
  }

  function playMoveByIndex(index, customBubble) {
    var move = MOVES[index];
    if (!move) return;
    currentIndex = index;

    // 若前一個動作是旋棍被中途打斷，先正規化角度避免倒轉
    if (activeMove && activeMove.id === 'spin') {
      cur.aRot = ((cur.aRot % 360) + 360) % 360;
      if (cur.aRot > 180) cur.aRot -= 360;
    }

    ALL_MOVE_CLASSES.forEach(function (cls) { stage.classList.remove(cls); });
    if (badgeEl) badgeEl.classList.remove('is-pop');
    void stage.offsetWidth;

    activeMove = move;
    moveElapsed = 0;
    stage.classList.add(move.className);
    setActiveButton(move.id);

    if (badgeEl) {
      badgeEl.textContent = move.badge;
      badgeEl.classList.add('is-pop');
    }
    if (customBubble !== false) {
      showBubble(typeof customBubble === 'string' ? customBubble : move.bubble);
    }
  }

  function playMoveById(moveId) {
    for (var i = 0; i < MOVES.length; i++) {
      if (MOVES[i].id === moveId) {
        playMoveByIndex(i);
        return;
      }
    }
  }

  moveBtns.forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      clearIntroTimers();
      playMoveById(btn.getAttribute('data-move'));
    });
  });

  stage.addEventListener('click', function (e) {
    if (e.target.closest('.float-pill') || e.target.closest('.move-dock')) return;
    clearIntroTimers();
    var nextIndex = (currentIndex + 1) % MOVES.length;
    playMoveByIndex(nextIndex);
  });

  // 滑鼠微視差追蹤（離開舞台時緩緩回正）
  document.addEventListener('mousemove', function (e) {
    var rect = stage.getBoundingClientRect();
    if (e.clientY > rect.bottom + 140) {
      mouseTiltX = 0;
      mouseTiltY = 0;
      return;
    }
    var cx = rect.left + rect.width / 2;
    var cy = rect.top + rect.height / 2;
    mouseTiltX = Math.max(-1, Math.min(1, (e.clientX - cx) / 360));
    mouseTiltY = Math.max(-1, Math.min(1, (e.clientY - cy) / 300));
  });

  requestAnimationFrame(tick);

  // 開場三連招示範（劈 -> 旋 -> 氣），結束後無縫銜接待機呼吸並顯示歡迎台詞
  introTimers.push(setTimeout(function () { playMoveByIndex(0, false); }, 250));
  introTimers.push(setTimeout(function () { playMoveByIndex(1, false); }, 1220));
  introTimers.push(setTimeout(function () { playMoveByIndex(3, false); }, 2420));
  introTimers.push(setTimeout(function () {
    showBubble('今日內力已滿，點掌櫃或下方招式拆招！');
  }, 3680));
})();

// ===== 江湖專欄：由 columns/posts.json 動態載入清單（支援選填 publishDate 預約上架）=====
(function setupColumnsList() {
  var listEl = document.getElementById('columnList');
  if (!listEl) return;

  function getTodayIso() {
    var d = new Date();
    var m = String(d.getMonth() + 1);
    var day = String(d.getDate());
    return d.getFullYear() + '-' + (m.length < 2 ? '0' + m : m) + '-' + (day.length < 2 ? '0' + day : day);
  }

  function renderPosts(posts) {
    var today = getTodayIso();
    var visible = posts.filter(function (post) {
      return !post.publishDate || post.publishDate <= today;
    });

    listEl.innerHTML = '';
    if (visible.length === 0) {
      var empty = document.createElement('p');
      empty.className = 'column-excerpt';
      empty.textContent = '目前尚無專欄文章，敬請期待。';
      listEl.appendChild(empty);
      return;
    }

    visible.forEach(function (post) {
      var article = document.createElement('article');
      article.className = 'column-item';

      var meta = document.createElement('p');
      meta.className = 'column-meta';
      meta.textContent = post.date || '';

      var title = document.createElement('h3');
      title.className = 'column-title';
      var titleLink = document.createElement('a');
      titleLink.href = post.url;
      titleLink.textContent = post.title;
      title.appendChild(titleLink);

      var excerpt = document.createElement('p');
      excerpt.className = 'column-excerpt';
      excerpt.textContent = post.excerpt || '';

      var more = document.createElement('a');
      more.className = 'column-link';
      more.href = post.url;
      more.textContent = '閱讀全文 →';

      article.appendChild(meta);
      article.appendChild(title);
      article.appendChild(excerpt);
      article.appendChild(more);
      listEl.appendChild(article);
    });
  }

  fetch('columns/posts.json?v=' + DAY_INDEX)
    .then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    })
    .then(renderPosts)
    .catch(function () {
      listEl.innerHTML = '<p class="column-excerpt">專欄清單載入失敗，請稍後重新整理。</p>';
    });
})();

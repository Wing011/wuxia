// 1. 掌櫃揮棒重播控制（方法二）
function replayMasterSwing() {
  const stage = document.getElementById("masterStage");
  if (!stage) return;
  const clone = stage.cloneNode(true);
  stage.parentNode.replaceChild(clone, stage);
}

// 2. 專欄卡片渲染
function renderColumns(filterCategory = "all") {
  const grid = document.getElementById("columnsGrid");
  if (!grid || typeof COLUMNS_DATA === "undefined") return;

  const filtered =
    filterCategory === "all"
      ? COLUMNS_DATA
      : COLUMNS_DATA.filter((item) => item.category === filterCategory);

  grid.innerHTML = filtered
    .map(
      (item) => `
      <article class="column-card">
        <div>
          <span class="card-cat">${item.categoryLabel}</span>
          <h3 class="card-title">${item.title}</h3>
          <p class="card-excerpt">${item.excerpt}</p>
        </div>
        <div class="card-footer">
          <span>${item.date} · ${item.readTime}</span>
          <button type="button" class="read-btn" onclick="openArticle('${item.id}')">閱讀全文 →</button>
        </div>
      </article>
    `
    )
    .join("");
}

// 3. 分類篩選按鈕綁定
function initFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderColumns(btn.dataset.category);
    });
  });
}

// 4. 閱讀全文彈窗控制
function openArticle(articleId) {
  const article = COLUMNS_DATA.find((item) => item.id === articleId);
  if (!article) return;

  document.getElementById("modalCategory").textContent = article.categoryLabel;
  document.getElementById("modalTitle").textContent = article.title;
  document.getElementById("modalMeta").textContent = `${article.date} ・ ${article.readTime}`;
  document.getElementById("modalBody").innerHTML = article.content
    .map((paragraph) => `<p>${paragraph}</p>`)
    .join("");

  document.getElementById("articleModal").classList.add("open");
}

function forceCloseModal() {
  document.getElementById("articleModal").classList.remove("open");
}

function closeModal(event) {
  if (event.target.id === "articleModal") {
    forceCloseModal();
  }
}

// 頁面載入後初始化
document.addEventListener("DOMContentLoaded", () => {
  renderColumns("all");
  initFilters();
});

import { apiInitializer } from "discourse/lib/api";

export default apiInitializer("1.8.0", (api) => {
  api.onPageChange(() => {
    initFloatingWidgets();
  });
});

function initFloatingWidgets() {
  // 检查是否已初始化
  if (document.querySelector(".robotime-fab")) {
    return;
  }
  
  // 检查是否登录
  const currentUser = document.querySelector(".header-dropdown-toggle.current-user");
  
  // 创建悬浮发帖按钮
  if (currentUser) {
    createFloatingButton();
  }
  
  // 创建活动通知块（桌面端）
  if (window.innerWidth > 768) {
    createActivityWidget();
  }
}

function createFloatingButton() {
  const fab = document.createElement("button");
  fab.className = "robotime-fab";
  fab.innerHTML = `
    <svg class="fab-icon" viewBox="0 0 24 24">
      <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
    </svg>
    <span class="fab-tooltip">Create Topic</span>
  `;
  
  fab.addEventListener("click", () => {
    const createBtn = document.querySelector("#create-topic");
    if (createBtn) {
      createBtn.click();
    } else {
      window.location.href = "/new-topic";
    }
  });
  
  document.body.appendChild(fab);
}

function createActivityWidget() {
  const widget = document.createElement("div");
  widget.className = "robotime-activity-widget";
  widget.innerHTML = `
    <div class="widget-header">
      <svg viewBox="0 0 24 24">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
      </svg>
      Events
    </div>
    <div class="carousel">
      <div class="slide active">
        <img src="/images/event-banner-1.png" alt="Event 1" />
      </div>
      <div class="slide">
        <img src="/images/event-banner-2.png" alt="Event 2" />
      </div>
      <div class="dots">
        <button class="dot active" data-index="0"></button>
        <button class="dot" data-index="1"></button>
      </div>
    </div>
    <a href="/c/events" class="widget-link">View All Events</a>
  `;
  
  document.body.appendChild(widget);
  
  // 轮播逻辑
  const slides = widget.querySelectorAll(".slide");
  const dots = widget.querySelectorAll(".dot");
  let currentIndex = 0;
  
  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === index);
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === index);
    });
  }
  
  // 自动轮播
  setInterval(() => {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
  }, 4000);
  
  // 点击切换
  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      currentIndex = parseInt(dot.dataset.index);
      showSlide(currentIndex);
    });
  });
}

// 响应式处理
window.addEventListener("resize", () => {
  const widget = document.querySelector(".robotime-activity-widget");
  const fab = document.querySelector(".robotime-fab");
  
  if (window.innerWidth <= 768) {
    if (widget) widget.style.display = "none";
    if (fab) fab.style.display = "none";
  } else {
    if (widget) widget.style.display = "block";
    const currentUser = document.querySelector(".header-dropdown-toggle.current-user");
    if (fab && currentUser) fab.style.display = "flex";
  }
});

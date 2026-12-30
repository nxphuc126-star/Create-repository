
const courses = [
  {
    id: 1,
    title: "HTML & CSS cơ bản",
    category: "web",
    tag: "THIẾT KẾ WEB",
    icon: "</>",
    level: "Người mới",
    description: "Làm quen với HTML và CSS, xây dựng giao diện website từ con số 0.",
    lessons: 18,
    duration: "4 giờ",
    link: "https://developer.mozilla.org/vi/docs/Learn_web_development"
  },
  {
    id: 2,
    title: "JavaScript căn bản",
    category: "code",
    tag: "LẬP TRÌNH",
    icon: "JS",
    level: "Cơ bản",
    description: "Tìm hiểu biến, hàm, điều kiện, vòng lặp và thao tác với DOM.",
    lessons: 22,
    duration: "6 giờ",
    link: "https://developer.mozilla.org/vi/docs/Web/JavaScript"
  },
  {
    id: 3,
    title: "Lập trình Lua",
    category: "code",
    tag: "LẬP TRÌNH",
    icon: "Lua",
    level: "Cơ bản",
    description: "Khám phá ngôn ngữ Lua, cú pháp, bảng, hàm và cách tổ chức code.",
    lessons: 16,
    duration: "5 giờ",
    link: "https://www.lua.org/manual/5.4/"
  },
  {
    id: 4,
    title: "Phát triển game 2D",
    category: "game",
    tag: "GAME DEV",
    icon: "2D",
    level: "Trung cấp",
    description: "Tìm hiểu cách tạo nhân vật, bản đồ, va chạm và cơ chế game.",
    lessons: 20,
    duration: "8 giờ",
    link: "https://manual.gamemaker.io/"
  },
  {
    id: 5,
    title: "Git & GitHub",
    category: "tool",
    tag: "CÔNG CỤ",
    icon: "GH",
    level: "Cơ bản",
    description: "Quản lý mã nguồn, commit, branch và làm việc với GitHub.",
    lessons: 12,
    duration: "3 giờ",
    link: "https://docs.github.com/"
  },
  {
    id: 6,
    title: "Responsive Web Design",
    category: "web",
    tag: "THIẾT KẾ WEB",
    icon: "RWD",
    level: "Trung cấp",
    description: "Thiết kế website tương thích với điện thoại, tablet và máy tính.",
    lessons: 14,
    duration: "5 giờ",
    link: "https://developer.mozilla.org/en-US/docs/Learn_web_development"
  }
];

const courseGrid = document.getElementById("courseGrid");
const savedGrid = document.getElementById("savedGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const emptyState = document.getElementById("emptyState");

const modal = document.getElementById("courseModal");
const modalClose = document.getElementById("modalClose");

let savedCourses = JSON.parse(localStorage.getItem("dak_saved_courses") || "[]");

function saveData() {
  localStorage.setItem("dak_saved_courses", JSON.stringify(savedCourses));
}

function createCard(course) {
  const isSaved = savedCourses.includes(course.id);

  return `
    <article class="course-card">
      <div class="course-cover">
        <div class="cover-icon">${course.icon}</div>
      </div>
      <div class="course-content">
        <span class="course-tag">${course.tag}</span>
        <h3>${course.title}</h3>
        <p>${course.description}</p>
        <div class="course-bottom">
          <span class="course-level">${course.level} · ${course.duration}</span>
          <div class="course-actions">
            <button class="small-btn save-btn ${isSaved ? "saved" : ""}"
              data-save="${course.id}" title="Lưu khóa học">
              ${isSaved ? "♥" : "♡"}
            </button>
            <button class="small-btn" data-detail="${course.id}">
              Chi tiết
            </button>
          </div>
        </div>
      </div>
    </article>
  `;
}

function renderCourses() {
  const keyword = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;

  const filtered = courses.filter(course => {
    const matchesKeyword =
      course.title.toLowerCase().includes(keyword) ||
      course.description.toLowerCase().includes(keyword);

    const matchesCategory =
      category === "all" || course.category === category;

    return matchesKeyword && matchesCategory;
  });

  courseGrid.innerHTML = filtered.map(createCard).join("");
  emptyState.hidden = filtered.length !== 0;

  renderSaved();
  updateStats();
}

function renderSaved() {
  const list = courses.filter(course => savedCourses.includes(course.id));

  savedGrid.innerHTML = list.length
    ? list.map(createCard).join("")
    : `<div class="empty-state">
        <span>♡</span>
        <h3>Chưa có khóa học nào</h3>
        <p>Nhấn biểu tượng trái tim để lưu khóa học.</p>
      </div>`;
}

function updateStats() {
  document.getElementById("courseCount").textContent = courses.length;
  document.getElementById("savedCount").textContent = savedCourses.length;
}

function toggleSave(id) {
  if (savedCourses.includes(id)) {
    savedCourses = savedCourses.filter(item => item !== id);
  } else {
    savedCourses.push(id);
  }

  saveData();
  renderCourses();
}

function openDetail(id) {
  const course = courses.find(item => item.id === id);
  if (!course) return;

  document.getElementById("modalCover").textContent = course.icon;
  document.getElementById("modalTitle").textContent = course.title;
  document.getElementById("modalCategory").textContent = course.tag;
  document.getElementById("modalDescription").textContent = course.description;
  document.getElementById("modalInfo").textContent =
    `Trình độ: ${course.level} | ${course.lessons} bài học | Thời lượng: ${course.duration}`;

  document.getElementById("modalLink").href = course.link;
  modal.classList.add("show");
}

document.addEventListener("click", event => {
  const saveButton = event.target.closest("[data-save]");
  const detailButton = event.target.closest("[data-detail]");

  if (saveButton) {
    toggleSave(Number(saveButton.dataset.save));
  }

  if (detailButton) {
    openDetail(Number(detailButton.dataset.detail));
  }
});

searchInput.addEventListener("input", renderCourses);
categoryFilter.addEventListener("change", renderCourses);

modalClose.addEventListener("click", () => {
  modal.classList.remove("show");
});

modal.addEventListener("click", event => {
  if (event.target === modal) {
    modal.classList.remove("show");
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    modal.classList.remove("show");
  }
});

renderCourses();

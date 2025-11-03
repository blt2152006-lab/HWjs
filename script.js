// Gọi hàm khi trang tải xong
window.addEventListener("load", initGallery);

function initGallery() {
  console.log("✅ Trang đã tải xong!");
  
  const figures = document.querySelectorAll("figure");

  // Gọi hàm để thêm tabindex cho mỗi ảnh
  addTabFocus(figures);

  // Gắn các sự kiện cho mỗi phần tử figure
  for (let i = 0; i < figures.length; i++) {
    const fig = figures[i];

    // Sự kiện chuột
    fig.addEventListener("mouseover", handleMouseOver);
    fig.addEventListener("mouseleave", handleMouseLeave);

    // Sự kiện bàn phím và focus
    fig.addEventListener("focus", handleFocus);
    fig.addEventListener("blur", handleBlur);
    fig.addEventListener("keydown", handleKeyDown);
  }
}

// ✅ Hàm thêm tabindex cho các figure
function addTabFocus(figures) {
  console.log("🧩 Đang thêm thuộc tính tabindex cho hình ảnh...");
  for (let i = 0; i < figures.length; i++) {
    figures[i].setAttribute("tabindex", i + 1);
  }
  console.log("✅ Hoàn tất thêm tabindex!");
}

// 🔹 Hiệu ứng khi rê chuột
function handleMouseOver(event) {
  event.currentTarget.style.backgroundColor = "#e0f3ff";
  console.log("🖱️ Mouse over: ", event.currentTarget.querySelector("figcaption").innerText);
}

function handleMouseLeave(event) {
  event.currentTarget.style.backgroundColor = "white";
  console.log("🖱️ Mouse leave");
}

// 🔹 Hiệu ứng khi focus/blur (khi dùng phím Tab)
function handleFocus(event) {
  event.currentTarget.style.outline = "3px solid #007bff";
  console.log("🎯 Focus on: ", event.currentTarget.querySelector("figcaption").innerText);
}

function handleBlur(event) {
  event.currentTarget.style.outline = "none";
  console.log("💨 Blur");
}

// 🔹 Sự kiện bàn phím (Enter hoặc Space)
function handleKeyDown(event) {
  if (event.key === "Enter" || event.key === " ") {
    const caption = event.currentTarget.querySelector("figcaption").innerText;
    alert(`Bạn đã chọn: ${caption}`);
    console.log("⌨️ Bạn đã nhấn phím kích hoạt trên:", caption);
  }
}

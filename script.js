const toggleModeBtn = document.getElementById("toggle-mode-btn");
const body = document.body;
const responsiveWarning = document.getElementById("responsive-warning");

function applyMode(mode) {
    body.classList.remove("light-mode", "dark-mode");
    body.classList.add(mode);

    if (mode === "dark-mode") {
        toggleModeBtn.style.color = "rgb(245, 245, 245)";
        toggleModeBtn.innerHTML = '<i class="ri-sun-line"></i>';
        responsiveWarning.style.backgroundColor = "rgb(2, 4, 8)";
    } else {
        toggleModeBtn.style.color = "rgb(2, 4, 8)";
        toggleModeBtn.innerHTML = '<i class="ri-moon-line"></i>';
        responsiveWarning.style.backgroundColor = "rgb(245, 245, 245)";
    }
}
let savedMode = localStorage.getItem("mode");
if (savedMode === null) {
    savedMode = "light-mode";
}
applyMode(savedMode);
toggleModeBtn.addEventListener("click", function () {
    let newMode;
    if (body.classList.contains("light-mode")) {
        newMode = "dark-mode";
    } else {
        newMode = "light-mode";
    }
    applyMode(newMode);
    localStorage.setItem("mode", newMode);
});
const flipBook = document.getElementById("flip_book");
const frontCover = document.querySelector('.front_cover');
const backCover = document.querySelector('.back_cover');
const totalPages = 77;
const initialZIndex = {};
const flipDuration = 800;
for (let i = 1; i <= totalPages; i += 2) {
    const pageIndex = (i + 1) / 2;
    const pageId = `page${pageIndex}`;
    const checkboxId = `page${pageIndex}_checkbox`;
    const pageCheckbox = document.createElement("input");
    pageCheckbox.type = "checkbox";
    pageCheckbox.id = checkboxId;
    document.body.appendChild(pageCheckbox);
    const pageDiv = document.createElement("div");
    pageDiv.className = "page";
    pageDiv.id = pageId;

    const zIndexValue = totalPages - i + 1;
    pageDiv.style.zIndex = zIndexValue;
    initialZIndex[pageId] = zIndexValue;

    pageDiv.innerHTML = `
        <div class="front_page">
            <label for="${checkboxId}"></label>
            <img class="edge_shading" src="./assets/images/front_page_edge_shading.webp" alt="">
            <img class="front_content" src="./assets/images/pages/${String(i).padStart(4, '0')}.jpeg" alt="Page ${i}">
        </div>
        <div class="back_page">
            <label for="${checkboxId}"></label>
            <img class="edge_shading" src="./assets/images/back_page_edge_shading.webp" alt="">
            <img class="back_content" src="./assets/images/pages/${String(i + 1).padStart(4, '0')}.jpeg" alt="Page ${i + 1}">
        </div>
    `;

    flipBook.insertBefore(pageDiv, backCover);
}
const checkboxes = document.querySelectorAll('input[type="checkbox"]');
checkboxes.forEach(checkbox => {
    checkbox.addEventListener('change', (e) => {
        const isCover = e.target.id === 'cover_checkbox';
        if (isCover) {
            if (e.target.checked) {
                frontCover.style.zIndex = 1000;
                frontCover.classList.add('flipped');
                setTimeout(() => {
                    frontCover.style.zIndex = 1;
                }, flipDuration);
            } else {
                // Đóng bìa
                frontCover.style.zIndex = 1000;
                frontCover.classList.remove('flipped');
                setTimeout(() => {
                    frontCover.style.zIndex = 99; 
                }, flipDuration);
            }
        } else {
            // Xử lý các trang
            const pageId = e.target.id.replace('_checkbox', '');
            const page = document.getElementById(pageId);
            if (!page) return;


            page.style.zIndex = 1000;

            if (e.target.checked) {
                page.classList.add('flipped');
                setTimeout(() => {
                    page.style.zIndex = 1;
                }, flipDuration);
            } else {
                page.classList.remove('flipped');
                setTimeout(() => {
                    if (initialZIndex[pageId] !== undefined) {
                        page.style.zIndex = initialZIndex[pageId];
                    }
                }, flipDuration);
            }
        }
    });
});
const ITEMS_PER_PAGE = 12;
let currentPage = 1;
let currentCategory = 'all';
let currentSearch = '';

const allProducts = document.querySelectorAll('.product-card');

document.addEventListener('DOMContentLoaded', function () {

    updateDisplay();
});

window.filterCategory = function (category, buttonElement) {
    currentCategory = category;
    currentPage = 1;

    const allButtons = document.querySelectorAll('.categories button');
    allButtons.forEach(btn => btn.classList.remove('active'));
    if (buttonElement) buttonElement.classList.add('active');

    updateDisplay();
};


const searchInput = document.getElementById('searchInput');
if (searchInput) {
    searchInput.addEventListener('input', function (e) {
        currentSearch = e.target.value.toLowerCase().trim();
        currentPage = 1;
        updateDisplay();
    });
}


window.changePage = function (direction) {
    currentPage += direction;
    updateDisplay();

    document.querySelector('.inventory').scrollIntoView({ behavior: 'smooth' });
};


function updateDisplay() {

    let visibleProducts = [];

    allProducts.forEach(card => {
        const cardText = card.textContent.toLowerCase();
        const cardCategory = card.getAttribute('data-category').trim().toLowerCase();

        const matchesSearch = cardText.includes(currentSearch);
        const matchesCategory = (currentCategory === 'all' || cardCategory === currentCategory.toLowerCase());

        if (matchesSearch && matchesCategory) {
            visibleProducts.push(card);
        } else {
            card.style.display = 'none';
        }
    });

    const totalPages = Math.ceil(visibleProducts.length / ITEMS_PER_PAGE) || 1;

    if (currentPage > totalPages) currentPage = totalPages;

    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;

    visibleProducts.forEach((card, index) => {
        if (index >= startIndex && index < endIndex) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });

    const pageInfo = document.getElementById('page-info');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');

    if (pageInfo) {
        pageInfo.textContent = `Page ${currentPage} of ${totalPages}`;
    }
    if (prevBtn) {
        prevBtn.disabled = (currentPage === 1);
    }
    if (nextBtn) {
        nextBtn.disabled = (currentPage === totalPages);
    }
}
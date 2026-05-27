export function searchFacilities() {
    const input = document.getElementById('searchInput');
    const filter = input.value.toLowerCase();
    const cards = document.querySelectorAll('.facility-card');
    let matches = 0;

    cards.forEach(card => {
        const keywords = card.dataset.keywords.toLowerCase();
        const title = card.querySelector('h3').textContent.toLowerCase();
        const description = card.querySelector('p').textContent.toLowerCase();
        const isVisible = keywords.includes(filter) || title.includes(filter) || description.includes(filter);

        card.style.display = isVisible ? 'block' : 'none';
        if (isVisible) matches += 1;
    });

    const results = document.getElementById('searchResults');
    results.textContent = filter.length > 0 ? `${matches} kết quả tìm thấy cho "${input.value}"` : '';
}

export function subscribeNewsletter() {
    const emailInput = document.getElementById('newsletterEmail');
    const message = document.getElementById('newsletterMessage');
    if (!emailInput.value || !emailInput.value.includes('@')) {
        message.textContent = 'Vui lòng nhập email hợp lệ.';
        message.style.color = '#d8000c';
        return;
    }
    message.textContent = 'Cảm ơn bạn đã đăng ký!';
    message.style.color = '#006400';
    emailInput.value = '';
}

window.searchFacilities = searchFacilities;
window.subscribeNewsletter = subscribeNewsletter;

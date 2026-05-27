const BACKEND_ORIGIN = 'http://localhost:3005';
const API_BASE = window.location.origin.includes(':3005')
    ? `${window.location.origin}/api`
    : `${BACKEND_ORIGIN}/api`;
const API_REVIEWS = `${API_BASE}/reviews`;

let reviewsCache = [];
let showAllReviews = false;

export async function initReviews() {
    const reviewForm = document.getElementById('reviewForm');
    const loadMoreBtn = document.getElementById('loadMoreReviewsBtn');

    if (reviewForm) {
        reviewForm.addEventListener('submit', submitReview);
    }

    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', () => {
            showAllReviews = !showAllReviews;
            loadMoreBtn.textContent = showAllReviews ? 'Thu gọn' : 'Xem thêm';
            renderReviews(reviewsCache);
        });
    }

    await loadReviews();
}

async function loadReviews() {
    const reviewsGrid = document.getElementById('reviewsGrid');
    if (!reviewsGrid) return;

    try {
        const response = await fetch(API_REVIEWS);
        if (!response.ok) {
            throw new Error('Không thể tải đánh giá.');
        }
        const reviews = await response.json();
        reviewsCache = Array.isArray(reviews) ? reviews : [];
        showAllReviews = false;
        renderReviews(reviewsCache);
    } catch (error) {
        console.error('Load reviews error:', error);
        if (reviewsGrid) {
            reviewsGrid.innerHTML = '<p>Không thể tải đánh giá. Vui lòng thử lại sau.</p>';
        }
    }
}

function renderReviews(reviews) {
    const reviewsGrid = document.getElementById('reviewsGrid');
    const loadMoreBtn = document.getElementById('loadMoreReviewsBtn');
    if (!reviewsGrid) return;

    if (!reviews || reviews.length === 0) {
        reviewsGrid.innerHTML = '<p>Chưa có đánh giá nào. Hãy là người đầu tiên để lại đánh giá!</p>';
        if (loadMoreBtn) loadMoreBtn.style.display = 'none';
        return;
    }

    const displayReviews = showAllReviews ? reviews : reviews.slice(0, 3);
    reviewsGrid.innerHTML = displayReviews.map(review => `
        <div class="review-card">
            <div class="review-stars">${'⭐'.repeat(review.rating || 5)}</div>
            <p class="review-text">"${escapeHtml(review.comment)}"</p>
            <p class="review-author">- ${escapeHtml(review.name)} ${review.email ? `| ${escapeHtml(review.email)}` : ''}</p>
            <p class="review-date">${formatDate(review.createdAt)}</p>
        </div>
    `).join('');

    if (loadMoreBtn) {
        if (reviews.length <= 3) {
            loadMoreBtn.style.display = 'none';
        } else {
            loadMoreBtn.style.display = 'inline-flex';
            loadMoreBtn.textContent = showAllReviews ? 'Thu gọn' : 'Xem thêm';
        }
    }
}

function escapeHtml(text) {
    return String(text || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

function formatDate(value) {
    if (!value) return '';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    return date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

async function submitReview(event) {
    event.preventDefault();
    const name = document.getElementById('reviewName').value.trim();
    const email = document.getElementById('reviewEmail').value.trim();
    const rating = parseInt(document.getElementById('reviewRating').value, 10);
    const comment = document.getElementById('reviewMessage').value.trim();
    const feedback = document.getElementById('reviewFeedback');

    if (!name || !email || !rating || !comment) {
        if (feedback) {
            feedback.textContent = 'Vui lòng điền đủ thông tin đánh giá trước khi gửi.';
            feedback.style.color = '#d8000c';
        }
        return;
    }

    try {
        const response = await fetch(API_REVIEWS, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, rating, comment }),
        });

        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.error || 'Không thể gửi đánh giá.');
        }

        if (feedback) {
            feedback.textContent = 'Cảm ơn bạn! Đánh giá đã được gửi.';
            feedback.style.color = '#006400';
        }
        reviewForm.reset();
        await loadReviews();
    } catch (error) {
        console.error('Submit review failed:', error);
        if (feedback) {
            feedback.textContent = error.message || 'Gửi đánh giá thất bại.';
            feedback.style.color = '#d8000c';
        }
    }
}

const reviewForm = document.getElementById('reviewForm');

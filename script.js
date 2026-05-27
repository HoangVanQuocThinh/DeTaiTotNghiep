// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Close mobile menu when a link is clicked
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Update active nav link on scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section[id]');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
});

// Facility Details Data
const facilityDetails = {
    phongHoc: {
        title: '📚 Phòng Học',
        content: `
            <h2>Phòng Học - Thông Tin Chi Tiết</h2>
            <p><strong>Số lượng:</strong> 50 phòng</p>
            <p><strong>Sức chứa:</strong> 30-60 sinh viên/phòng</p>
            <p><strong>Trang bị:</strong></p>
            <ul>
                <li>Máy chiếu 4K</li>
                <li>Hệ thống âm thanh cao cấp</li>
                <li>Bảng trắng thông minh (Smart board)</li>
                <li>WiFi tốc độ cao</li>
                <li>Hệ thống điều hòa không khí hiện đại</li>
                <li>Ghế ngồi thoải mái, bàn học rộng rãi</li>
            </ul>
            <p><strong>Giờ hoạt động:</strong> 7:00 - 22:00 hàng ngày</p>
            <p><strong>Quy tắc sử dụng:</strong> Giữ gìn vệ sinh, không ăn uống trong lớp, tắt điện trước khi ra khỏi phòng</p>
        `
    },
    phongLab: {
        title: '🔬 Phòng Thực Hành',
        content: `
            <h2>Phòng Thực Hành - Thông Tin Chi Tiết</h2>
            <p><strong>Số lượng:</strong> 20 phòng thực hành</p>
            <p><strong>Chuyên ngành:</strong></p>
            <ul>
                <li>Phòng Hóa học (8 phòng)</li>
                <li>Phòng Sinh học (6 phòng)</li>
                <li>Phòng Vật lý (4 phòng)</li>
                <li>Phòng Công nghệ (2 phòng)</li>
            </ul>
            <p><strong>Trang bị:</strong></p>
            <ul>
                <li>Thiết bị thực hành chuyên môn cao cấp</li>
                <li>Hóa chất và nguyên liệu thử nghiệm đầy đủ</li>
                <li>Hệ thống an toàn lao động đầy đủ</li>
                <li>Kính bảo vệ, áo khoác phòng chống</li>
            </ul>
            <p><strong>Giám sát:</strong> Có giáo viên hướng dẫn trong mỗi buổi thực hành</p>
            <p><strong>Đặt lịch:</strong> Liên hệ phòng Đào Tạo trước 1 tuần</p>
        `
    },
    thuVien: {
        title: '📖 Thư Viện',
        content: `
            <h2>Thư Viện - Thông Tin Chi Tiết</h2>
            <p><strong>Diện tích:</strong> 5000m²</p>
            <p><strong>Tổng số sách:</strong> 50.000+ cuốn</p>
            <p><strong>Tài liệu:</strong></p>
            <ul>
                <li>Sách giáo khoa và tham khảo</li>
                <li>Tạp chí khoa học quốc tế</li>
                <li>Luận văn, luận án</li>
                <li>Tài liệu số hóa (E-books, E-journals)</li>
            </ul>
            <p><strong>Khu vực:</strong></p>
            <ul>
                <li>Khu đọc tham khảo chung</li>
                <li>Khu đọc yên tĩnh (Silent zone)</li>
                <li>Khu làm việc nhóm (Group study)</li>
                <li>Khu tranh tài (Computer zone)</li>
                <li>Phòng hội thảo</li>
            </ul>
            <p><strong>Giờ mở cửa:</strong> 7:00 - 21:00 (Thứ Hai - Chủ Nhật)</p>
            <p><strong>Quy tắc:</strong> Giữ im lặng, không chép sách, trả sách đúng hạn</p>
        `
    },
    phongMay: {
        title: '💻 Phòng Máy Tính',
        content: `
            <h2>Phòng Máy Tính - Thông Tin Chi Tiết</h2>
            <p><strong>Số lượng phòng:</strong> 3 phòng</p>
            <p><strong>Tổng số máy tính:</strong> 150+ máy</p>
            <p><strong>Cấu hình máy:</strong></p>
            <ul>
                <li>CPU: Intel Core i7/AMD Ryzen 7</li>
                <li>RAM: 16GB DDR4</li>
                <li>SSD: 512GB</li>
                <li>GPU: NVIDIA GeForce GTX 1660</li>
            </ul>
            <p><strong>Phần mềm:</strong></p>
            <ul>
                <li>Microsoft Office Suite</li>
                <li>Visual Studio Code, IntelliJ IDEA</li>
                <li>MATLAB, Python, Java</li>
                <li>Photoshop, AutoCAD</li>
            </ul>
            <p><strong>Kết nối:</strong> WiFi 5G, Cáp Ethernet 1Gbps</p>
            <p><strong>Giờ làm việc:</strong> 7:00 - 22:00 hàng ngày</p>
            <p><strong>Đăng ký tài khoản:</strong> Tại phòng Công Nghệ Thông Tin</p>
        `
    },
    phongTheLuc: {
        title: '🏋️ Phòng Thể Lực',
        content: `
            <h2>Phòng Thể Lực - Thông Tin Chi Tiết</h2>
            <p><strong>Diện tích:</strong> 2000m²</p>
            <p><strong>Thiết bị:</strong></p>
            <ul>
                <li>Dụng cụ tạ (từ 2.5kg - 50kg)</li>
                <li>Máy tập cardio: 30+ máy</li>
                <li>Thiết bị yoga và stretching</li>
                <li>Sàn đấm boxing</li>
                <li>Máy kéo tay, máy đạp xe tĩnh</li>
            </ul>
            <p><strong>Dịch vụ bổ sung:</strong></p>
            <ul>
                <li>Hướng dẫn viên tập luyện</li>
                <li>Lớp Yoga vào các buổi tối</li>
                <li>Lớp aerobic từ thứ Hai - Thứ Sáu</li>
            </ul>
            <p><strong>Giờ hoạt động:</strong> 6:00 - 21:00 hàng ngày</p>
            <p><strong>Phí sử dụng:</strong> Miễn phí cho sinh viên (cần thẻ sinh viên)</p>
            <p><strong>Quy tắc:</strong> Quét thẻ sinh viên, mang khăn tập, dùy nước, để đồ lại chỗ</p>
        `
    },
    canTin: {
        title: '🍽️ Căn Tín Sinh Viên',
        content: `
            <h2>Căn Tín Sinh Viên - Thông Tin Chi Tiết</h2>
            <p><strong>Sức chứa:</strong> 500 chỗ ngồi</p>
            <p><strong>Diện tích:</strong> 3000m²</p>
            <p><strong>Thực đơn:</strong></p>
            <ul>
                <li>Cơm trường giá rẻ (15.000 - 25.000đ)</li>
                <li>Mỳ, bánh mỳ, bánh tráng nước</li>
                <li>Nước ép trái cây tươi</li>
                <li>Đồ ăn vặt và khoai chiên</li>
                <li>Phục vụ thực đơn dân tộc</li>
            </ul>
            <p><strong>Tiêu chuẩn vệ sinh:</strong></p>
            <ul>
                <li>Chứng chỉ HACCP (Hazard Analysis Critical Control Point)</li>
                <li>Kiểm tra vệ sinh hàng ngày</li>
                <li>Nguyên liệu sạch, có nguồn gốc rõ ràng</li>
            </ul>
            <p><strong>Giờ phục vụ:</strong> 6:30 - 19:00 hàng ngày</p>
            <p><strong>Thanh toán:</strong> Tiền mặt hoặc thẻ suất ăn sinh viên</p>
            <p><strong>Liên hệ:</strong> (054) 3830-556 ext. 234</p>
        `
    }
};

const BACKEND_ORIGIN = 'http://localhost:3005';
const API_BASE = window.location.origin.includes(':3005') ? `${window.location.origin}/api` : `${BACKEND_ORIGIN}/api`;
const API_REVIEWS = `${API_BASE}/reviews`;

function scrollToSection(sectionId) {
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        const offsetTop = targetSection.offsetTop - 80;
        window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
}

// Show Detail Modal
function showDetail(facilityId) {
    const modal = document.getElementById('detailModal');
    const modalBody = document.getElementById('modalBody');
    
    if (facilityDetails[facilityId]) {
        modalBody.innerHTML = facilityDetails[facilityId].content;
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

// Close Detail Modal
function closeDetail() {
    const modal = document.getElementById('detailModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    const modal = document.getElementById('detailModal');
    if (e.target === modal) {
        closeDetail();
    }
});

// Form Submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;
        
        // Validate
        if (!name || !email || !subject || !message) {
            alert('Vui lòng điền đầy đủ thông tin bắt buộc (*)');
            return;
        }
        
        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Vui lòng nhập email hợp lệ');
            return;
        }
        
        // Create message content
        const messageContent = `
Thông Tin Liên Hệ:
-------------------
Họ và Tên: ${name}
Email: ${email}
Số Điện Thoại: ${phone || 'Không cung cấp'}
Chủ Đề: ${subject}

Nội Dung:
${message}
-------------------
Thời gian gửi: ${new Date().toLocaleString('vi-VN')}
        `;
        
        // In thực tế, bạn sẽ gửi này tới server
        // Ở đây chúng ta sẽ hiển thị một thông báo thành công
        console.log('Tin nhắn được gửi:', messageContent);
        
        // Show success message
        alert('Cảm ơn bạn! Tin nhắn của bạn đã được gửi thành công.\nChúng tôi sẽ liên hệ lại trong 24 giờ.');
        
        // Reset form
        contactForm.reset();
    });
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
        renderReviews(reviews);
    } catch (error) {
        console.error('Load reviews error:', error);
    }
}

function renderReviews(reviews) {
    const reviewsGrid = document.getElementById('reviewsGrid');
    if (!reviewsGrid) return;

    if (!reviews || reviews.length === 0) {
        reviewsGrid.innerHTML = '<p>Chưa có đánh giá nào. Hãy là người đầu tiên để lại đánh giá!</p>';
        return;
    }

    reviewsGrid.innerHTML = reviews.map(review => `
        <div class="review-card">
            <div class="review-stars">${'⭐'.repeat(review.rating || 5)}</div>
            <p class="review-text">"${escapeHtml(review.comment)}"</p>
            <p class="review-author">- ${escapeHtml(review.name)}, ${escapeHtml(review.email)}</p>
        </div>
    `).join('');
}

function escapeHtml(text) {
    return String(text || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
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
            headers: {'Content-Type': 'application/json'},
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
        document.getElementById('reviewForm').reset();
        loadReviews();
    } catch (error) {
        console.error('Submit review failed:', error);
        if (feedback) {
            feedback.textContent = error.message || 'Gửi đánh giá thất bại.';
            feedback.style.color = '#d8000c';
        }
    }
}

const reviewForm = document.getElementById('reviewForm');
if (reviewForm) {
    reviewForm.addEventListener('submit', submitReview);
}

loadReviews();

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideInUp 0.6s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe facility cards
const facilityCards = document.querySelectorAll('.facility-card');
facilityCards.forEach(card => {
    card.style.opacity = '0';
    observer.observe(card);
});

// Observe stat items
const statItems = document.querySelectorAll('.stat-item');
statItems.forEach(item => {
    item.style.opacity = '0';
    observer.observe(item);
});

// ========== TÍNH NĂNG MỚI ==========

// Dark Mode Toggle
const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        themeToggle.textContent = isDark ? '☀️' : '🌙';
        localStorage.setItem('darkMode', isDark);
    });

    if (localStorage.getItem('darkMode') === 'true') {
        document.body.classList.add('dark-mode');
        themeToggle.textContent = '☀️';
    }
}

// Language Support
const languages = {
    vi: {
        'Trang Chủ': 'Trang Chủ',
        'Cơ Sở Vật Chất': 'Cơ Sở Vật Chất',
        'Giới Thiệu': 'Giới Thiệu',
        'Đánh Giá': 'Đánh Giá',
        'Liên Hệ': 'Liên Hệ',
        'Phòng Học': 'Phòng Học',
        'Phòng Thực Hành': 'Phòng Thực Hành',
    },
    en: {
        'Trang Chủ': 'Home',
        'Cơ Sở Vật Chất': 'Facilities',
        'Giới Thiệu': 'About',
        'Đánh Giá': 'Reviews',
        'Liên Hệ': 'Contact',
        'Phòng Học': 'Classrooms',
        'Phòng Thực Hành': 'Labs',
    },
    zh: {
        'Trang Chủ': '首页',
        'Cơ Sở Vật Chất': '设施',
        'Giới Thiệu': '关于',
        'Đánh Giá': '评论',
        'Liên Hệ': '联系',
        'Phòng Học': '教室',
        'Phòng Thực Hành': '实验室',
    }
};

let currentLanguage = 'vi';

function changeLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('language', lang);
    
    const langBtn = document.getElementById('langBtn');
    const langCodes = { vi: 'VI', en: 'EN', zh: 'ZH' };
    langBtn.textContent = `🌐 ${langCodes[lang]}`;
    
    console.log('Language changed to:', lang);
}

// Newsletter Subscription
function subscribeNewsletter() {
    const emailInput = document.getElementById('newsletterEmail');
    const messageDiv = document.getElementById('newsletterMessage');
    const email = emailInput.value.trim();
    
    if (!email) {
        messageDiv.textContent = '⚠️ Vui lòng nhập email';
        messageDiv.style.color = '#e74c3c';
        return;
    }
    
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
        messageDiv.textContent = '⚠️ Email không hợp lệ';
        messageDiv.style.color = '#e74c3c';
        return;
    }
    
    // Lưu email vào localStorage
    let subscribers = JSON.parse(localStorage.getItem('subscribers') || '[]');
    if (!subscribers.includes(email)) {
        subscribers.push(email);
        localStorage.setItem('subscribers', JSON.stringify(subscribers));
    }
    
    messageDiv.textContent = '✓ Cảm ơn! Bạn đã đăng ký thành công';
    messageDiv.style.color = '#27ae60';
    emailInput.value = '';
    
    setTimeout(() => {
        messageDiv.textContent = '';
    }, 3000);
}

// Gallery Data - Thêm ảnh cho từng cơ sở
const galleryData = {
    phongHoc: [
        { src: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23667eea" width="400" height="300"/%3E%3Ctext x="50%" y="50%" font-size="24" fill="white" text-anchor="middle" dominant-baseline="middle"%3EPhòng Học 1%3C/text%3E%3C/svg%3E', caption: 'Phòng Học 1 - Công suất 60 sinh viên' },
        { src: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23764ba2" width="400" height="300"/%3E%3Ctext x="50%" y="50%" font-size="24" fill="white" text-anchor="middle" dominant-baseline="middle"%3EPhòng Học 2%3C/text%3E%3C/svg%3E', caption: 'Phòng Học 2 - Có Smart Board' },
        { src: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%238e44ad" width="400" height="300"/%3E%3Ctext x="50%" y="50%" font-size="24" fill="white" text-anchor="middle" dominant-baseline="middle"%3EPhòng Học 3%3C/text%3E%3C/svg%3E', caption: 'Phòng Học 3 - Không gian rộng' }
    ],
    phongLab: [
        { src: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%2316a085" width="400" height="300"/%3E%3Ctext x="50%" y="50%" font-size="24" fill="white" text-anchor="middle" dominant-baseline="middle"%3EPhòng Hóa%3C/text%3E%3C/svg%3E', caption: 'Phòng Hóa - Thiết bị chuyên dụng' },
        { src: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%2327ae60" width="400" height="300"/%3E%3Ctext x="50%" y="50%" font-size="24" fill="white" text-anchor="middle" dominant-baseline="middle"%3EPhòng Sinh%3C/text%3E%3C/svg%3E', caption: 'Phòng Sinh - Kính hiển vi cao cấp' },
    ],
    thuVien: [
        { src: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%2329b6f6" width="400" height="300"/%3E%3Ctext x="50%" y="50%" font-size="24" fill="white" text-anchor="middle" dominant-baseline="middle"%3EThư Viện 1%3C/text%3E%3C/svg%3E', caption: 'Khu vực đọc chính' },
        { src: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%232196f3" width="400" height="300"/%3E%3Ctext x="50%" y="50%" font-size="24" fill="white" text-anchor="middle" dominant-baseline="middle"%3EThư Viện 2%3C/text%3E%3C/svg%3E', caption: 'Khu vực tự học yên tĩnh' },
    ],
    phongMay: [
        { src: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23e74c3c" width="400" height="300"/%3E%3Ctext x="50%" y="50%" font-size="24" fill="white" text-anchor="middle" dominant-baseline="middle"%3EPhòng Máy 1%3C/text%3E%3C/svg%3E', caption: 'Phòng Máy - 50 máy tính' },
        { src: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23c0392b" width="400" height="300"/%3E%3Ctext x="50%" y="50%" font-size="24" fill="white" text-anchor="middle" dominant-baseline="middle"%3EPhòng Máy 2%3C/text%3E%3C/svg%3E', caption: 'Phòng Máy - Cấu hình cao' },
    ],
    phongTheLuc: [
        { src: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23f39c12" width="400" height="300"/%3E%3Ctext x="50%" y="50%" font-size="24" fill="white" text-anchor="middle" dominant-baseline="middle"%3EGym 1%3C/text%3E%3C/svg%3E', caption: 'Khu vực tạ và cardio' },
        { src: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23e67e22" width="400" height="300"/%3E%3Ctext x="50%" y="50%" font-size="24" fill="white" text-anchor="middle" dominant-baseline="middle"%3EGym 2%3C/text%3E%3C/svg%3E', caption: 'Lớp Yoga & Aerobic' },
    ],
    canTin: [
        { src: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23e91e63" width="400" height="300"/%3E%3Ctext x="50%" y="50%" font-size="24" fill="white" text-anchor="middle" dominant-baseline="middle"%3ECăn Tín 1%3C/text%3E%3C/svg%3E', caption: 'Khu vực ăn chính' },
        { src: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23c2185b" width="400" height="300"/%3E%3Ctext x="50%" y="50%" font-size="24" fill="white" text-anchor="middle" dominant-baseline="middle"%3ECăn Tín 2%3C/text%3E%3C/svg%3E', caption: 'Quầy thức ăn nhanh' },
    ]
};

// Try to load external images from assets/images/<facility>/1.jpg|png|webp
function preloadExternalGalleryImages() {
    Object.keys(galleryData).forEach((key) => {
        (async () => {
            const images = [];
            let captions = [];
            try {
                const capResp = await fetch(`assets/images/${key}/captions.json`);
                if (capResp.ok) captions = await capResp.json();
            } catch (e) {
                /* ignore */
            }

            for (let i = 1; i <= 10; i++) {
                let found = false;
                const exts = ['jpg', 'png', 'webp'];
                for (const ext of exts) {
                    const url = `assets/images/${key}/${i}.${ext}`;
                    // attempt to load
                    // wrap in a promise so we can wait for onload/onerror
                    // if loaded, push and stop trying other exts for this index
                    // otherwise continue trying next ext
                    // Note: this overhead is small and runs only when user places files
                    // Use Image() to test availability
                    // eslint-disable-next-line no-undef
                    const ok = await new Promise((resolve) => {
                        const img = new Image();
                        img.onload = () => resolve(true);
                        img.onerror = () => resolve(false);
                        img.src = url;
                    });
                    if (ok) {
                        images.push({ src: url, caption: captions[i - 1] || `${key} ${i}` });
                        found = true;
                        break;
                    }
                }
                // if not found for this index, continue — maybe next index exists
            }

            if (images.length > 0) {
                galleryData[key] = images;
                // if the gallery is currently open for this key, refresh display
                if (currentGalleryFacility === key) {
                    currentGalleryIndex = 0;
                    displayGalleryImage();
                }
            }
        })();
    });
}

// Start preloading external images (non-blocking)
preloadExternalGalleryImages();

let currentGalleryFacility = null;
let currentGalleryIndex = 0;

function showGallery(facilityId) {
    currentGalleryFacility = facilityId;
    currentGalleryIndex = 0;
    displayGalleryImage();
    document.getElementById('galleryModal').classList.add('active');
}

function closeGallery() {
    document.getElementById('galleryModal').classList.remove('active');
}

function displayGalleryImage() {
    const images = galleryData[currentGalleryFacility];
    if (images && images[currentGalleryIndex]) {
        document.getElementById('galleryImage').src = images[currentGalleryIndex].src;
        document.getElementById('galleryCaption').textContent = images[currentGalleryIndex].caption;
    }
}

function nextImage() {
    const images = galleryData[currentGalleryFacility];
    currentGalleryIndex = (currentGalleryIndex + 1) % images.length;
    displayGalleryImage();
}

function prevImage() {
    const images = galleryData[currentGalleryFacility];
    currentGalleryIndex = (currentGalleryIndex - 1 + images.length) % images.length;
    displayGalleryImage();
}

// Search Functionality
function searchFacilities() {
    const searchInput = document.getElementById('searchInput').value.toLowerCase();
    const facilityCards = document.querySelectorAll('.facility-card');
    const results = [];
    
    facilityCards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        const description = card.querySelector('p').textContent.toLowerCase();
        const keywords = card.dataset.keywords.toLowerCase();
        
        if (title.includes(searchInput) || description.includes(searchInput) || keywords.includes(searchInput)) {
            card.style.display = 'block';
            results.push(card.querySelector('h3').textContent);
        } else {
            card.style.display = 'none';
        }
    });
}

// PDF Export Functions
function exportPDF(facilityId) {
    const facility = facilityDetails[facilityId];
    const content = facility.content;
    
    const printWindow = window.open('', '', 'width=800,height=600');
    printWindow.document.write(`
        <html>
        <head>
            <title>${facility.title}</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 20px; }
                h2 { color: #667eea; }
                p { line-height: 1.6; }
                ul { margin-left: 20px; }
            </style>
        </head>
        <body>
            <h1>Trường ĐH Khoa Học Huế</h1>
            ${content}
            <footer style="margin-top: 30px; border-top: 1px solid #ddd; padding-top: 20px; font-size: 12px; color: #666;">
                <p>Tạo vào: ${new Date().toLocaleString('vi-VN')}</p>
                <p>Website: www.huescience.edu.vn</p>
            </footer>
        </body>
        </html>
    `);
    printWindow.document.close();
    printWindow.print();
}

function exportContactPDF() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    if (!name || !email || !subject || !message) {
        alert('Vui lòng điền đầy đủ thông tin bắt buộc');
        return;
    }
    
    const printWindow = window.open('', '', 'width=800,height=600');
    printWindow.document.write(`
        <html>
        <head>
            <title>Thông tin liên hệ</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 20px; }
                h2 { color: #667eea; }
                .info { background: #f8f9fa; padding: 15px; border-radius: 5px; margin-bottom: 20px; }
                .label { font-weight: bold; color: #667eea; }
            </style>
        </head>
        <body>
            <h1>Trường ĐH Khoa Học Huế - Biểu Mẫu Liên Hệ</h1>
            <div class="info">
                <p><span class="label">Họ và Tên:</span> ${name}</p>
                <p><span class="label">Email:</span> ${email}</p>
                <p><span class="label">Số Điện Thoại:</span> ${phone || 'Không cung cấp'}</p>
                <p><span class="label">Chủ Đề:</span> ${subject}</p>
                <p><span class="label">Nội Dung:</span></p>
                <p>${message.replace(/\n/g, '<br>')}</p>
                <p><span class="label">Ngày gửi:</span> ${new Date().toLocaleString('vi-VN')}</p>
            </div>
            <footer style="margin-top: 30px; border-top: 1px solid #ddd; padding-top: 20px; font-size: 12px; color: #666;">
                <p>Biểu mẫu này được tạo từ hệ thống liên hệ của ĐH Khoa Học Huế</p>
            </footer>
        </body>
        </html>
    `);
    printWindow.document.close();
    printWindow.print();
}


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
        title: '� Khu vực Thể Thao',
        content: `
            <h2>Khu vực Thể Thao - Thông Tin Chi Tiết</h2>
            <p><strong>Tiện ích:</strong></p>
            <ul>
                <li>Sân bóng rổ tiêu chuẩn</li>
                <li>Sân bóng chuyền trong nhà</li>
                <li>Sân bóng đá mini</li>
            </ul>
            <p><strong>Trang thiết bị:</strong></p>
            <ul>
                <li>Rổ bóng rổ, lưới bóng chuyền, khung thành bóng đá</li>
                <li>Bóng rổ, bóng chuyền và bóng đá sẵn sàng sử dụng</li>
                <li>Đèn chiếu sáng ban đêm</li>
                <li>Phòng thay đồ và khu vực nghỉ ngơi</li>
            </ul>
            <p><strong>Giờ hoạt động:</strong> 6:00 - 21:00 hàng ngày</p>
            <p><strong>Hướng dẫn:</strong> Ưu tiên sinh viên, giữ gìn sạch sẽ và tuân thủ quy định an toàn.</p>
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

export function showDetail(key) {
    const detailModal = document.getElementById('detailModal');
    const modalBody = document.getElementById('modalBody');
    const detail = facilityDetails[key];

    if (!detail) return;
    modalBody.innerHTML = `<h1>${detail.title}</h1>${detail.content}`;
    detailModal.style.display = 'flex';
}

export function closeDetail() {
    const detailModal = document.getElementById('detailModal');
    detailModal.style.display = 'none';
}

const galleryImages = {
    phongHoc: [
        { src: 'assets/images/phongHoc/phonghoc1.jpg', caption: 'Phòng Học 1' },
        { src: 'assets/images/phongHoc/phonghoc2.jpg', caption: 'Phòng Học 2' }
    ],
    phongLab: [
        { src: 'assets/images/phongLab/phongmay1.jpg', caption: 'Phòng Máy Tính 1' },
        { src: 'assets/images/phongLab/phongmay2.jpg', caption: 'Phòng Máy Tính 2' }
    ],
    thuVien: [
        { src: 'assets/images/thuVien/thuvien1.jpg', caption: 'Thư Viện 1' },
        { src: 'assets/images/thuVien/thuvien2.jpg', caption: 'Thư Viện 2' }
    ],
    phongMay: [
        { src: 'assets/images/phongMay/phonglab1.jpg', caption: 'Phòng Thực Hành 1' },
        { src: 'assets/images/phongMay/phonglab2.jpg', caption: 'Phòng Thực Hành 2' }
    ],
    phongTheLuc: [
        { src: 'assets/images/phongTheLuc/bongda.jpg', caption: 'Sân Bóng Đá' },
        { src: 'assets/images/phongTheLuc/sanbongro.jpg', caption: 'Sân Bóng Rổ' }
    ],
    canTin: [
        { src: 'https://via.placeholder.com/800x500?text=Căn+Tín+1', caption: 'Căn Tín 1' },
        { src: 'https://via.placeholder.com/800x500?text=Căn+Tín+2', caption: 'Căn Tín 2' }
    ]
};

let currentGallery = null;
let currentImageIndex = 0;

export function showGallery(key) {
    const galleryModal = document.getElementById('galleryModal');
    const galleryImage = document.getElementById('galleryImage');
    const galleryCaption = document.getElementById('galleryCaption');
    const images = galleryImages[key] || [];
    if (images.length === 0) return;

    currentGallery = images;
    currentImageIndex = 0;
    galleryImage.src = images[0].src;
    galleryCaption.textContent = images[0].caption;
    galleryModal.style.display = 'flex';
}

export function closeGallery() {
    const galleryModal = document.getElementById('galleryModal');
    galleryModal.style.display = 'none';
}

export function nextImage() {
    if (!currentGallery) return;
    currentImageIndex = (currentImageIndex + 1) % currentGallery.length;
    const active = currentGallery[currentImageIndex];
    document.getElementById('galleryImage').src = active.src;
    document.getElementById('galleryCaption').textContent = active.caption;
}

export function prevImage() {
    if (!currentGallery) return;
    currentImageIndex = (currentImageIndex - 1 + currentGallery.length) % currentGallery.length;
    const active = currentGallery[currentImageIndex];
    document.getElementById('galleryImage').src = active.src;
    document.getElementById('galleryCaption').textContent = active.caption;
}

export function exportPDF(key) {
    alert('Chức năng xuất PDF tạm thời đang phát triển.');
}

export function exportContactPDF() {
    alert('Tính năng xuất PDF liên hệ sẽ sớm có.');
}

window.showDetail = showDetail;
window.closeDetail = closeDetail;
window.showGallery = showGallery;
window.closeGallery = closeGallery;
window.nextImage = nextImage;
window.prevImage = prevImage;
window.exportPDF = exportPDF;
window.exportContactPDF = exportContactPDF;

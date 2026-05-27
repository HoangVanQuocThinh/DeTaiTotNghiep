# Website Cơ Sở Vật Chất - Trường ĐH Khoa Học Huế

Một website chuyên nghiệp để phản ánh cơ sở vật chất của Trường Đại Học Khoa Học Huế

## 📋 Nội Dung Website

### 1. **Trang Chủ (Hero Section)**
- Giới thiệu nổi bật về trường
- Call-to-action để khám phá cơ sở vật chất

### 2. **Phần Giới Thiệu (About Section)**
- Thông tin chung về trường
- Thống kê:
  - 5000+ sinh viên
  - 200+ giảng viên
  - 50+ phòng học

### 3. **Danh Mục Cơ Sở Vật Chất (Facilities Section)**
Hiển thị 6 cơ sở vật chất chính:
- **📚 Phòng Học** - 50 phòng với đầy đủ trang bị
- **🔬 Phòng Thực Hành** - 20 phòng chuyên biệt
- **📖 Thư Viện** - 50.000+ cuốn sách
- **💻 Phòng Máy Tính** - 150+ máy tính
- **🏋️ Phòng Thể Lực** - Trang thiết bị hiện đại
- **🍽️ Căn Tín Sinh Viên** - Sức chứa 500 chỗ

Mỗi cơ sở có nút "Xem Chi Tiết" để mở modal với thông tin chi tiết.

### 4. **Phần Liên Hệ (Contact Section)**
- Thông tin liên lạc: Địa chỉ, điện thoại, email
- Giờ làm việc
- Form liên hệ với các trường:
  - Họ và Tên (bắt buộc)
  - Email (bắt buộc)
  - Số Điện Thoại
  - Chủ Đề (bắt buộc): Yêu cầu tham quan, Hỏi về hỗ trợ, Phản hồi, Khác
  - Nội Dung (bắt buộc)

### 5. **Footer**
- Bản quyền

## 🎨 Tính Năng

### Giao Diện
- **Responsive Design**: Tương thích với tất cả kích thước màn hình (desktop, tablet, mobile)
- **Hiệu Ứng Hình Động**: 
  - Fade-in/slide-in animations
  - Smooth scrolling
  - Hover effects
- **Gradient Colors**: Sử dụng gradient tím-xanh lam chuyên nghiệp
- **Giao Diện Hiện Đại**: Card-based layout, clean typography

### Chức Năng
- **Navigation Bar Sticky**: Menu cố định ở đầu trang
- **Mobile Menu**: Hamburger menu cho thiết bị di động
- **Active Navigation Link**: Tự động cập nhật link active khi scroll
- **Smooth Scrolling**: Cuộn mượt mà đến các section
- **Modal Dialog**: Hiển thị chi tiết cơ sở vật chất trong modal
- **Form Validation**: Kiểm tra dữ liệu biểu mẫu trước khi gửi
- **Intersection Observer**: Hiệu ứng animation khi phần tử xuất hiện trong viewport

## 📁 Cấu Trúc File

```
DeTaiTotNghiep/
├── index.html      # File HTML chính
├── styles.css      # File CSS cho styling
├── script.js       # File JavaScript cho interactivity
└── README.md       # File hướng dẫn này
```

## 🚀 Cách Sử Dụng

### 1. **Mở Website**
- Mở file `index.html` bằng trình duyệt web (Chrome, Firefox, Edge, Safari, v.v.)
- Hoặc sử dụng Live Server trong VS Code

### 2. **Chỉnh Sửa Thông Tin**
- Mở `index.html` và sửa đổi thông tin trường, địa chỉ, điện thoại, email
- Thêm hoặc xóa cơ sở vật chất bằng cách sao chép card và chỉnh sửa
- Cập nhật thông tin chi tiết trong object `facilityDetails` trong `script.js`

### 3. **Tùy Chỉnh Màu Sắc**
- Màu chính được định nghĩa trong `styles.css`
- Tìm và thay đổi `#667eea` (xanh lam) và `#764ba2` (tím)

### 4. **Thêm Hình Ảnh** (Nâng cao)
- Tạo thư mục `images/`
- Thêm hình ảnh vào HTML bằng `<img>` tag
- Cập nhật CSS để styling hình ảnh

## 🔧 Tùy Chỉnh

### Thêm Cơ Sở Vật Chất Mới

1. **Trong HTML (index.html):**
```html
<div class="facility-card" data-facility="tenCoso">
    <div class="facility-icon">🆕</div>
    <h3>Tên Cơ Sở</h3>
    <p>Mô tả ngắn</p>
    <button class="btn btn-secondary" onclick="showDetail('tenCoso')">Xem Chi Tiết</button>
</div>
```

2. **Trong JavaScript (script.js):**
```javascript
tenCoso: {
    title: '🆕 Tên Cơ Sở',
    content: `
        <h2>Tên Cơ Sở - Thông Tin Chi Tiết</h2>
        <p>Thông tin chi tiết ở đây...</p>
    `
}
```

### Tùy Chỉnh Màu Sắc

Tìm các dòng sau trong `styles.css` và thay đổi giá trị màu:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

## 🌍 Hỗ Trợ Trình Duyệt

- ✅ Chrome (v90+)
- ✅ Firefox (v88+)
- ✅ Safari (v14+)
- ✅ Edge (v90+)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 📱 Responsive Breakpoints

- **Desktop**: > 768px (2 cột layout)
- **Tablet**: 481px - 768px (1-2 cột)
- **Mobile**: ≤ 480px (1 cột)

## 💡 Mẹo Sử Dụng

1. **Tối ưu hóa SEO**: Thêm meta tags trong `<head>`
2. **Hình ảnh**: Sử dụng PNG/WebP cho chất lượng tốt
3. **Performance**: Tối ưu hóa kích thước hình ảnh
4. **Accessibility**: Thêm alt text cho tất cả hình ảnh

## 📧 Lưu Ý Về Form

Hiện tại, form liên hệ chỉ hiển thị thông báo thành công. Để gửi email thực tế, bạn cần:

1. Thiết lập backend server (Node.js + Express, PHP, Python, v.v.)
2. Cấu hình email service (Gmail, SendGrid, v.v.)
3. Thay đổi JavaScript để gửi dữ liệu tới server

Ví dụ với fetch API:
```javascript
fetch('/api/send-email', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({name, email, phone, subject, message})
})
```

## 🎓 Học Từ Project

Dự án này minh họa:
- HTML semantics tốt
- CSS Grid & Flexbox
- Responsive design
- JavaScript DOM manipulation
- Form validation
- Animation & transitions
- UX/UI best practices

## 📄 License

Dự án này được tạo cho Trường Đại Học Khoa Học Huế

---

**Tạo ngày:** 5 Tháng 5 Năm 2026
**Phiên bản:** 1.0

const BACKEND_ORIGIN = 'http://localhost:3005';
const API_CONTACTS = window.location.origin.includes(':3005')
    ? `${window.location.origin}/api/contacts`
    : `${BACKEND_ORIGIN}/api/contacts`;

async function postContact(payload) {
    const response = await fetch(API_CONTACTS, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
    });

    if (!response.ok) {
        const text = await response.text();
        throw new Error(text || 'Lỗi gửi dữ liệu đến server.');
    }

    return await response.json();
}

export function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    const contactMessage = document.getElementById('contactMessage');
    if (!contactForm || !contactMessage) return;

    contactForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value.trim();

        if (!name || !email || !subject || !message) {
            contactMessage.textContent = 'Vui lòng điền đầy đủ thông tin.';
            contactMessage.style.color = '#d8000c';
            return;
        }

        const payload = {
            name,
            email,
            phone,
            subject,
            message,
            createdAt: new Date().toISOString()
        };

        try {
            const result = await postContact(payload);
            contactMessage.textContent = `Gửi thành công. ID liên hệ: ${result.id || 'đã lưu'}`;
            contactMessage.style.color = '#006400';
            contactForm.reset();
        } catch (error) {
            console.error('Server push error:', error);
            contactMessage.textContent = 'Gửi thất bại. Vui lòng thử lại.';
            contactMessage.style.color = '#d8000c';
        }
    });
}

const sampleContacts = [
    {
        name: 'Nguyễn Văn A',
        email: 'nguyenvana@example.com',
        phone: '0987654321',
        subject: 'Yêu cầu tham quan',
        message: 'Em muốn đặt lịch tham quan thư viện vào tuần sau.',
        createdAt: '2026-05-24T15:47:53.914Z'
    },
    {
        name: 'Trần Thị B',
        email: 'tranthib@example.com',
        phone: '0912345678',
        subject: 'Hỏi về phòng thực hành',
        message: 'Tôi muốn biết lịch sử dụng phòng thực hành vào chiều thứ 3.',
        createdAt: '2026-05-24T15:50:11.123Z'
    },
    {
        name: 'Lê Văn C',
        email: 'levanc@example.com',
        phone: '0933221100',
        subject: 'Phản hồi thư viện',
        message: 'Thư viện rất tốt nhưng cần thêm ổ cắm điện.',
        createdAt: '2026-05-24T16:02:20.999Z'
    },
    {
        name: 'Phạm Thị D',
        email: 'phamthid@example.com',
        phone: '0901122334',
        subject: 'Đăng ký sự kiện',
        message: 'Em muốn đăng ký tham gia sự kiện giới thiệu cơ sở vật chất.',
        createdAt: '2026-05-24T16:10:00.500Z'
    },
    {
        name: 'Hoàng Văn E',
        email: 'hoangvane@example.com',
        phone: '0977886655',
        subject: 'Cần hỗ trợ',
        message: 'Em gặp lỗi khi đăng ký phòng máy tính trực tuyến.',
        createdAt: '2026-05-24T16:21:33.210Z'
    },
    {
        name: 'Bùi Thị F',
        email: 'buithif@example.com',
        phone: '0965544332',
        subject: 'Ý kiến về căn tin',
        message: 'Căn tin nên mở thêm món ăn chay vào buổi tối.',
        createdAt: '2026-05-24T16:35:47.612Z'
    },
    {
        name: 'Đinh Văn G',
        email: 'dinhvang@example.com',
        phone: '0944778899',
        subject: 'Thông tin phòng tập',
        message: 'Khi nào phòng thể lực mở cửa vào cuối tuần?',
        createdAt: '2026-05-24T16:45:02.781Z'
    },
    {
        name: 'Ngô Thị H',
        email: 'ngothih@example.com',
        phone: '0899001122',
        subject: 'Phản hồi dịch vụ',
        message: 'Dịch vụ lễ tân rất thân thiện và chuyên nghiệp.',
        createdAt: '2026-05-24T16:55:59.001Z'
    },
    {
        name: 'Vũ Văn I',
        email: 'vuvani@example.com',
        phone: '0911998877',
        subject: 'Câu hỏi học bổng',
        message: 'Em cần tư vấn học bổng cho sinh viên mới.',
        createdAt: '2026-05-24T17:05:13.314Z'
    },
    {
        name: 'Phan Thị K',
        email: 'phanthik@example.com',
        phone: '0922334455',
        subject: 'Đề xuất cải tiến',
        message: 'Cần thêm khu vực nghỉ ngơi trong khu học tập.',
        createdAt: '2026-05-24T17:15:25.678Z'
    }
];

export async function seedSampleContacts() {
    const contactMessage = document.getElementById('contactMessage');
    if (!contactMessage) return;
    contactMessage.textContent = 'Đang thêm 10 dữ liệu mẫu...';
    contactMessage.style.color = '#333';

    try {
        const results = [];
        for (const item of sampleContacts) {
            const result = await postContact(item);
            results.push(result.id || 'ok');
        }
        contactMessage.textContent = `Đã thêm 10 dữ liệu mẫu. IDs: ${results.join(', ')}`;
        contactMessage.style.color = '#006400';
    } catch (error) {
        console.error('Server seed error:', error);
        contactMessage.textContent = 'Thêm dữ liệu mẫu thất bại. Kiểm tra cấu hình server.';
        contactMessage.style.color = '#d8000c';
    }
}

window.initContactForm = initContactForm;
window.seedSampleContacts = seedSampleContacts;

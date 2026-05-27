const sql = require('mssql');

const dbConfig = {
  user: process.env.DB_USER || 'sa',
  password: process.env.DB_PASSWORD || '123',
  server: process.env.DB_SERVER || 'DESKTOP-JEHLC5B',
  database: process.env.DB_NAME || 'DeTaiTotNghiep',
  port: parseInt(process.env.DB_PORT, 10) || 1433,
  options: {
    encrypt: false,
    trustServerCertificate: true,
    instanceName: process.env.DB_INSTANCE_NAME || 'SQLEXPRESS',
  },
};

const data = [
  { name: "Nguyễn Văn An", email: "nguyenvanan@gmail.com", phone: "0912345678", subject: "Đăng ký tham quan", message: "Em muốn đăng ký tham quan phòng thực hành máy tính vào tuần sau.", createdAt: "2026-05-24T15:50:00.000Z" },
  { name: "Trần Thị Bình", email: "tranthibinh@gmail.com", phone: "0987654321", subject: "Hỏi về tài liệu thư viện", message: "Thư viện trường mình có hỗ trợ mượn tài liệu nghiên cứu về IoT không ạ?", createdAt: "2026-05-24T15:52:10.000Z" },
  { name: "Lê Hoàng Cường", email: "lehoangcuong@gmail.com", phone: "0905123456", subject: "Lịch làm việc phòng Lab", message: "Cho em hỏi lịch mở cửa của phòng lab công nghệ phần mềm.", createdAt: "2026-05-24T15:55:00.000Z" },
  { name: "Phạm Minh Đức", email: "phamminhduc@gmail.com", phone: "0934567890", subject: "Yêu cầu thông tin cơ sở vật chất", message: "Em muốn xin thông tin cấu hình máy chiếu tại các phòng học khu B.", createdAt: "2026-05-24T15:58:15.000Z" },
  { name: "Vũ Thị Hải Yến", email: "vuthihaiyen@gmail.com", phone: "0978112233", subject: "Mượn hội trường tổ chức sự kiện", message: "Đoàn trường có thể hỗ trợ tụi em mượn hội trường lớn vào thứ Sáu tới không?", createdAt: "2026-05-24T16:00:00.000Z" },
  { name: "Hoàng Văn Long", email: "hoangvanlong@gmail.com", phone: "0961223344", subject: "Báo lỗi hạ tầng mạng", message: "Hệ thống wifi ở khu vực tự học của thư viện hiện tại đang khá chập chờn.", createdAt: "2026-05-24T16:02:45.000Z" },
  { name: "Đỗ Minh Quân", email: "dominhquan@gmail.com", phone: "0918889999", subject: "Mượn thiết bị thực hành", message: "Em muốn hỏi về quy trình đăng ký mượn kit vi điều khiển ESP32 của bộ môn.", createdAt: "2026-05-24T16:05:20.000Z" },
  { name: "Phan Thu Thảo", email: "phanthuthao@gmail.com", phone: "0909998887", subject: "Góp ý cải thiện phòng học", message: "Em xin phép đóng góp ý kiến về việc bổ sung thêm ổ cắm điện tại các bàn học nhóm.", createdAt: "2026-05-24T16:10:00.000Z" },
  { name: "Bùi Anh Tuấn", email: "buianhtuan@gmail.com", phone: "0955554443", subject: "Báo hỏng thiết bị phòng học", message: "Hệ thống điều hòa ở phòng B202 đang bị chảy nước, nhờ nhà trường kiểm tra lại.", createdAt: "2026-05-24T16:12:30.000Z" },
  { name: "Ngô Quốc Việt", email: "ngoquocviet@gmail.com", phone: "0922334455", subject: "Hỏi thông tin thực tập", message: "Em muốn tìm danh sách các doanh nghiệp liên kết đang tuyển thực tập sinh ngành phần mềm.", createdAt: "2026-05-24T16:15:00.000Z" }
];

async function prepareTable(pool) {
  const createTableQuery = `
    IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'contacts')
    BEGIN
      CREATE TABLE contacts (
        id INT IDENTITY(1,1) PRIMARY KEY,
        name NVARCHAR(200) NOT NULL,
        email NVARCHAR(200) NOT NULL,
        phone NVARCHAR(50) NULL,
        subject NVARCHAR(200) NOT NULL,
        message NVARCHAR(MAX) NOT NULL,
        createdAt DATETIME2 NOT NULL
      );
    END;
  `;
  await pool.request().query(createTableQuery);
}

async function seedData() {
  try {
    const pool = await sql.connect(dbConfig);
    await prepareTable(pool);

    let count = 0;
    for (const item of data) {
      await pool.request()
        .input('name', sql.NVarChar(200), item.name)
        .input('email', sql.NVarChar(200), item.email)
        .input('phone', sql.NVarChar(50), item.phone)
        .input('subject', sql.NVarChar(200), item.subject)
        .input('message', sql.NVarChar(sql.MAX), item.message)
        .input('createdAt', sql.DateTime2, new Date(item.createdAt))
        .query(`
          INSERT INTO contacts (name, email, phone, subject, message, createdAt)
          VALUES (@name, @email, @phone, @subject, @message, @createdAt);
        `);

      count += 1;
      console.log(`Đã chèn ${count}/${data.length}: ${item.name}`);
    }

    console.log(`Hoàn thành: đã chèn ${count} bản ghi vào bảng contacts.`);
    process.exit(0);
  } catch (error) {
    console.error('Lỗi khi seed SQL Server:', error.message || error);
    process.exit(1);
  }
}

seedData();

const express = require('express');
const path = require('path');
const sql = require('mssql');
const cors = require('cors');
const bcrypt = require('bcryptjs');

const app = express();
const port = process.env.PORT || 3000;

const rawDbServer = process.env.DB_SERVER || 'DESKTOP-JEHLC5B';
const defaultDbInstance = process.env.DB_INSTANCE_NAME || 'SQLEXPRESS';

let dbServer = rawDbServer;
let dbInstance = defaultDbInstance;
if (rawDbServer.includes('\\')) {
  const parts = rawDbServer.split('\\');
  dbServer = parts[0];
  if (parts[1]) {
    dbInstance = parts[1];
  }
}

const dbConfigBase = {
  user: process.env.DB_USER || 'sa',
  password: process.env.DB_PASSWORD || '123',
  server: dbServer,
  database: process.env.DB_NAME || 'HUSC_CSVC',
  options: {
    encrypt: false,
    trustServerCertificate: true,
  },
};

const dbPort = process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : undefined;
let dbConfig = { ...dbConfigBase };
if (dbPort) {
  dbConfig.port = dbPort;
} else if (dbInstance) {
  dbConfig.options = { ...dbConfigBase.options, instanceName: dbInstance };
}

let pool;

async function ensureTables(pool) {
  const createContactsTable = `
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

  const createUsersTable = `
    IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'users')
    BEGIN
      CREATE TABLE users (
        id INT IDENTITY(1,1) PRIMARY KEY,
        username NVARCHAR(100) NOT NULL UNIQUE,
        email NVARCHAR(200) NOT NULL UNIQUE,
        password_hash NVARCHAR(500) NOT NULL,
        full_name NVARCHAR(200) NULL,
        role NVARCHAR(50) NULL,
        is_active BIT NOT NULL DEFAULT 1,
        createdAt DATETIME2 NOT NULL,
        updatedAt DATETIME2 NULL
      );
    END;
  `;

  const createReviewsTable = `
    IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'reviews')
    BEGIN
      CREATE TABLE reviews (
        id INT IDENTITY(1,1) PRIMARY KEY,
        name NVARCHAR(200) NOT NULL,
        email NVARCHAR(200) NULL,
        rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
        comment NVARCHAR(MAX) NOT NULL,
        createdAt DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME()
      );
    END;
  `;

  await pool.request().query(createContactsTable);
  await pool.request().query(createUsersTable);
  await pool.request().query(createReviewsTable);
}

async function tryConnect(config) {
  const connection = await sql.connect(config);
  await ensureTables(connection);
  return connection;
}

async function getPool() {
  if (!pool) {
    const attempts = [];
    const configs = [];
    const fallbackHosts = ['localhost', '127.0.0.1'];

    if (dbPort) {
      configs.push({ ...dbConfig });
    } else {
      if (dbInstance) {
        configs.push({ ...dbConfig, options: { ...dbConfig.options, instanceName: dbInstance } });
      }
      configs.push({ ...dbConfig, port: 1433, options: { ...dbConfig.options } });

      for (const fallbackHost of fallbackHosts) {
        if (fallbackHost !== dbConfig.server) {
          if (dbInstance) {
            configs.push({
              ...dbConfig,
              server: fallbackHost,
              options: { ...dbConfig.options, instanceName: dbInstance }
            });
          }
          configs.push({
            ...dbConfig,
            server: fallbackHost,
            port: 1433,
            options: { ...dbConfig.options }
          });
        }
      }
    }

    for (const config of configs) {
      try {
        pool = await tryConnect(config);
        console.log('Connected to SQL Server:', {
          server: config.server,
          port: config.port,
          instanceName: config.options && config.options.instanceName,
        });
        break;
      } catch (error) {
        attempts.push(error);
        console.error('SQL connect attempt failed:', {
          server: config.server,
          port: config.port,
          instanceName: config.options && config.options.instanceName,
          message: error.message || error
        });
      }
    }

    if (!pool) {
      const error = new Error('Không thể kết nối tới SQL Server sau nhiều lần thử.');
      error.details = attempts;
      throw error;
    }
  }
  return pool;
}

app.use(cors({
  origin: true,
  methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type'],
}));
app.options('/api/*', cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.post('/api/auth/register', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email và mật khẩu là bắt buộc.' });
  }

  try {
    const pool = await getPool();
    const existing = await pool.request()
      .input('email', sql.NVarChar(200), email)
      .query('SELECT id FROM users WHERE email = @email');

    if (existing.recordset.length > 0) {
      return res.status(400).json({ error: 'Email đã tồn tại.' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    await pool.request()
      .input('username', sql.NVarChar(100), email)
      .input('email', sql.NVarChar(200), email)
      .input('password_hash', sql.NVarChar(500), passwordHash)
      .input('createdAt', sql.DateTime2, new Date())
      .input('is_active', sql.Bit, 1)
      .query(
        `INSERT INTO users (username, email, password_hash, createdAt, is_active)
         VALUES (@username, @email, @password_hash, @createdAt, @is_active);`
      );

    return res.status(201).json({ success: true, email });
  } catch (error) {
    console.error('Auth register error:', error);
    return res.status(500).json({ error: 'Lỗi server khi đăng ký.' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email và mật khẩu là bắt buộc.' });
  }

  try {
    const pool = await getPool();
    const result = await pool.request()
      .input('email', sql.NVarChar(200), email)
      .query('SELECT id, username, email, password_hash, is_active FROM users WHERE email = @email');

    const user = result.recordset[0];
    if (!user) {
      return res.status(401).json({ error: 'Email hoặc mật khẩu không đúng.' });
    }

    if (!user.is_active) {
      return res.status(403).json({ error: 'Tài khoản bị khóa.' });
    }

    const passwordValid = await bcrypt.compare(password, user.password_hash);
    if (!passwordValid) {
      return res.status(401).json({ error: 'Email hoặc mật khẩu không đúng.' });
    }

    return res.json({ success: true, user: { id: user.id, username: user.username, email: user.email } });
  } catch (error) {
    console.error('Auth login error:', error);
    return res.status(500).json({ error: 'Lỗi server khi đăng nhập.' });
  }
});

app.post('/api/contacts', async (req, res) => {
  const { name, email, phone, subject, message, createdAt } = req.body;

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: 'Thiếu thông tin bắt buộc.' });
  }

  try {
    const pool = await getPool();
    const result = await pool.request()
      .input('name', sql.NVarChar(200), name)
      .input('email', sql.NVarChar(200), email)
      .input('phone', sql.NVarChar(50), phone || null)
      .input('subject', sql.NVarChar(200), subject)
      .input('message', sql.NVarChar(sql.MAX), message)
      .input('createdAt', sql.DateTime2, createdAt ? new Date(createdAt) : new Date())
      .query(
        `INSERT INTO contacts (name, email, phone, subject, message, createdAt)
         OUTPUT INSERTED.id
         VALUES (@name, @email, @phone, @subject, @message, @createdAt);`
      );

    const inserted = result.recordset && result.recordset[0];
    return res.status(201).json({ success: true, id: inserted ? inserted.id : null });
  } catch (error) {
    console.error('SQL insert error:', error);
    return res.status(500).json({ error: 'Lỗi server khi lưu dữ liệu.' });
  }
});

app.post('/api/reviews', async (req, res) => {
  const { name, email, rating, comment } = req.body;

  if (!name || !rating || !comment) {
    return res.status(400).json({ error: 'Vui lòng điền đầy đủ thông tin đánh giá.' });
  }

  try {
    const pool = await getPool();
    await pool.request()
      .input('name', sql.NVarChar(200), name)
      .input('email', sql.NVarChar(200), email || null)
      .input('rating', sql.Int, rating)
      .input('comment', sql.NVarChar(sql.MAX), comment)
      .input('createdAt', sql.DateTime2, new Date())
      .query(
        `INSERT INTO reviews (name, email, rating, comment, createdAt)
         VALUES (@name, @email, @rating, @comment, @createdAt);`
      );

    return res.status(201).json({ success: true });
  } catch (error) {
    console.error('SQL insert review error:', error);
    return res.status(500).json({ error: 'Lỗi server khi lưu đánh giá.' });
  }
});

app.get('/api/reviews', async (req, res) => {
  try {
    const pool = await getPool();
    const result = await pool.request().query('SELECT name, email, rating, comment, createdAt FROM reviews ORDER BY createdAt DESC');
    return res.json(result.recordset || []);
  } catch (error) {
    console.error('SQL select reviews error:', error);
    return res.status(500).json({ error: 'Lỗi server khi đọc đánh giá.' });
  }
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

async function startApp() {
  await getPool();
  app.listen(port, () => {
    console.log(`Server chạy tại http://localhost:${port}`);
    console.log('Cấu hình SQL Server:', {
      server: dbConfig.server,
      database: dbConfig.database,
      user: dbConfig.user,
      instanceName: dbConfig.options.instanceName,
      port: dbConfig.port,
    });
  });
}

startApp().catch((error) => {
  console.error('Server khởi tạo thất bại:', error);
  process.exit(1);
});

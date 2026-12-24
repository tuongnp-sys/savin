# Savin

Ngân hàng mẫu để giả lập tiết kiệm. Số liệu giả lập, không dùng để gửi tiền thật.

```bash
cd app
npm install
npm test
npm run dev
```

Mở http://localhost:5174

## Biến môi trường

Sao chép `app/.env.example` thành `app/.env`. File `.env` không commit.

- `DATABASE_URL`: chuỗi Neon pooled của Savin. Để trống thì máy local dùng file `data/store.json`.
- `SESSION_SECRET`: chuỗi ký cookie `savin_session`.
- `ADMIN_EMAIL`: email quản trị. Đăng ký hoặc đăng nhập bằng email này thì vào được `/quan-tri`.

Trên Vercel, đặt Root Directory là `app`, rồi thêm `DATABASE_URL`, `SESSION_SECRET` và `ADMIN_EMAIL` trong Environment Variables. GitHub không chứa secret.

Tài khoản `ADMIN_EMAIL` vào `/quan-tri` để xem tổng quan, người dùng và kịch bản.

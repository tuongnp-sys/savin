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
- `ADMIN_EMAIL`: email quản trị.
- `ADMIN_PASSWORD`: mật khẩu quản trị, tối thiểu 8 ký tự. Đổi trong `.env` và trên Vercel khi cần. Email này không đăng ký như tài khoản thường.

Người dùng thường đăng nhập bằng email và mật khẩu đã đăng ký.

Trên Vercel, đặt Root Directory là `app`, rồi thêm `DATABASE_URL`, `SESSION_SECRET`, `ADMIN_EMAIL` và `ADMIN_PASSWORD` trong Environment Variables. GitHub không chứa secret.

Đăng nhập `ADMIN_EMAIL` với `ADMIN_PASSWORD` rồi vào `/quan-tri` để xem tổng quan, người dùng, kịch bản và lời mời lớp học.

Lớp học `/hoc` chỉ mở cho quản trị và người nhận lời mời. Admin tạo link tại `/quan-tri`, sao chép, rồi gửi qua email hoặc Zalo. Nội dung bài nằm trên máy chủ, không nằm trong gói giao diện công khai.

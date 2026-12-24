# Savin

Savin là web app độc lập trong `d:\savin`. Không phải Maths. Không sửa `d:\maths`. Không import code, không gọi API, không dùng cookie hay cơ sở dữ liệu của Maths.

## Việc của app
Một ngân hàng mẫu. Người dùng chọn loại hình tiết kiệm, sửa lãi suất giả lập, gửi góp khi có tiền, tái tục lãi kép, rồi so sánh vài kịch bản. Số liệu là giả lập.

## Đọc trước khi code
- `.cursor/rules/savin-core.mdc`
- `.cursor/rules/savin-products.mdc`
- `.cursor/rules/savin-interest.mdc`
- `.cursor/rules/savin-ui-auth.mdc`
- `.cursor/rules/savin-locked.mdc`

## Thứ tự dựng
1. Khung app: thanh ngôn ngữ, đăng nhập, trang ngân hàng mẫu
2. Máy tính lãi theo ngày, kèm test gửi góp và tái tục
3. Form giả lập và bảng kết quả
4. So sánh kịch bản
5. Lưu kịch bản khi đã đăng nhập

## Khi người dùng bảo tiếp
Làm bước kế trong danh sách trên. Không mở rộng sang lãi suất thật hay so sánh ngân hàng thật khi chưa được yêu cầu.

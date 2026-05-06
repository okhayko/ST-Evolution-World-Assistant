# ST-Evolution-World-Assistant

Evolution World Assistant — phiên bản mở rộng bên thứ ba của SillyTavern.

## Khả năng hiện tại

- Điều phối workflow trong ngữ cảnh chat một nhân vật
- Chuỗi chặn chính `before_reply` và chuỗi fallback sự kiện
- Workflow `after_reply`, chạy lại lượt hiện tại, rollback controller
- Đọc/ghi workflow của thẻ nhân vật
- Ghi worldbook, biên dịch controller, bind tầng chat và khôi phục snapshot
- Panel plugin, menu đũa phép, và nút FAB nổi

## Giới hạn hiện tại

- Chỉ hỗ trợ chat một nhân vật
- Không hỗ trợ `group chat`

Khi vào chat nhóm, Assistant sẽ hiển thị rõ ràng rằng ngữ cảnh hiện tại không được hỗ trợ và ngăn các quy trình ghi vào worldbook tiếp tục thực thi.

## Hành vi runtime

### before_reply

- Ưu tiên sử dụng chuỗi chặn chính `generate_interceptor` từ manifest
- Nếu host không trúng interceptor chính nhưng vẫn phát sinh sự kiện tạo nội dung, chuỗi fallback `GENERATION_AFTER_COMMANDS` sẽ tiếp quản
- Cả chuỗi chính và fallback đều có cơ chế chống trùng lặp để tránh thực thi nhiều lần trong cùng một lượt

### after_reply

- Thực thi sau khi assistant trả lời xong
- Hỗ trợ chạy lại workflow của lượt hiện tại
- Hỗ trợ rollback controller

### Namespace cấu hình

- Assistant chỉ ghi vào `evolution_world_assistant`
- Nếu phát hiện bucket cũ `evolution_world` mà bucket mới chưa tồn tại, sẽ tự động migrate khi khởi động lần đầu
- Sau khi migrate sẽ không ghi ngược lại bucket cũ để tránh ghi đè lẫn nhau với repo EW cũ

## Các điểm vào UI

- Panel extension
- Menu extension với nút đũa phép
- Nút FAB nổi có thể bật/tắt

Công tắc FAB hỗ trợ tắt/mở ngay trong runtime mà không cần reload trang.

## Phát triển

```bash
npm install
npm run build
```

File build output nằm trong thư mục `dist/`.# ST-Evolution-World-Assistant

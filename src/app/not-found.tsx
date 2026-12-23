import { Action } from "@/components/ui";

export default function NotFound() {
  return <main id="noi-dung" className="detail-page not-found shell">
    <h1>Không tìm thấy trang</h1>
    <p>Đường dẫn có thể đã thay đổi. Bạn có thể trở về trang chủ để tiếp tục.</p>
    <Action href="/" variant="solid">Về trang chủ</Action>
  </main>;
}

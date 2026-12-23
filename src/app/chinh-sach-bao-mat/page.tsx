import { DetailHeader } from "@/components/detail";
import { metadataFor, site } from "@/lib/site";

export const metadata = metadataFor("Chính sách bảo mật", "Cách thông tin đăng ký tư vấn được tiếp nhận và xử lý.", "/chinh-sach-bao-mat");

export default function PrivacyPage() {
  return <main id="noi-dung" className="detail-page">
    <DetailHeader label="Về trang chủ" backHref="/" title="Chính sách bảo mật" />
    <div className="shell article-body">
      <section><h2>Thông tin được thu thập</h2><p>Biểu mẫu tư vấn tiếp nhận họ tên, số điện thoại, email nếu được cung cấp, loại công trình, ngân sách dự kiến và nội dung bạn chủ động chia sẻ.</p></section>
      <section><h2>Mục đích sử dụng</h2><p>Thông tin được lưu cùng thời điểm gửi để tiếp nhận yêu cầu, chuẩn bị buổi trao đổi và liên hệ về công trình của bạn.</p></section>
      <section><h2>Chỉnh sửa hoặc yêu cầu xóa thông tin</h2><p>Bạn có thể gửi yêu cầu qua {site.email ? <a href={`mailto:${site.email}`}>{site.email}</a> : <a href="/#lien-he">biểu mẫu liên hệ</a>}. Vui lòng nêu rõ nội dung cần cập nhật hoặc xóa và cách để phản hồi cho bạn.</p></section>
    </div>
  </main>;
}

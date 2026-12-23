import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { services } from "@/lib/content";
import { navigation, site } from "@/lib/site";
import { Brand } from "./ui";

export function ContactLinks() {
  return <div className="contact-links">
    {site.hotline && <a href={`tel:${site.hotline.replace(/[^\d+]/g, "")}`}><Phone size={18} aria-hidden="true" /> {site.hotline}</a>}
    {site.zaloUrl && <a href={site.zaloUrl}><MessageCircle size={18} aria-hidden="true" /> Liên hệ qua Zalo</a>}
    {site.email && <a href={`mailto:${site.email}`}><Mail size={18} aria-hidden="true" /> {site.email}</a>}
    {site.showroom && (site.showroomUrl
      ? <a href={site.showroomUrl}><MapPin size={18} aria-hidden="true" /> {site.showroom}</a>
      : <p><MapPin size={18} aria-hidden="true" /> {site.showroom}</p>)}
  </div>;
}

export function Footer() {
  return <footer className="footer">
    <div className="shell">
      <div className="footer-grid">
        <div><Brand /><p>{site.description}</p>{site.legalName && <p>{site.legalName}</p>}<ContactLinks /></div>
        <div><h2>Khám phá</h2><nav aria-label="Điều hướng cuối trang">{navigation.slice(1).map(([label, id]) => <Link key={id} href={`/#${id}`}>{label}</Link>)}</nav></div>
        <div><h2>Dịch vụ</h2><nav aria-label="Các dịch vụ">{services.map((item) => <Link key={item.slug} href={`/dich-vu/${item.slug}`}>{item.name}</Link>)}</nav></div>
        <div><h2>Trao đổi về công trình</h2><Link className="footer-action" href="/#lien-he">Đặt lịch tư vấn <ArrowUpRight size={15} aria-hidden="true" /></Link>
          {site.social.length > 0 && <nav aria-label="Mạng xã hội">{site.social.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>}
        </div>
      </div>
      <div className="footer-bottom"><p>© {new Date().getFullYear()} {site.legalName || site.name}</p><Link href="/chinh-sach-bao-mat">Chính sách bảo mật</Link></div>
    </div>
  </footer>;
}

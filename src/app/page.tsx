import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Action, EditorialLink, PhotoFrame, SectionHeading } from "@/components/ui";
import { Motion } from "@/components/motion";
import { Portfolio } from "@/components/portfolio";
import { Consultation } from "@/components/consultation";
import { ContactLinks } from "@/components/footer";
import { articles, capabilities, photos, processSteps, projects, services } from "@/lib/content";
import { cover, site } from "@/lib/site";

export default function Home() {
  return <main id="noi-dung">
    <Motion />
    <section className="hero" id="trang-chu" aria-labelledby="hero-title">
      <div className="hero-image" data-parallax>
        <Image src={cover.src} alt={cover.alt} fill sizes="100vw" priority />
      </div>
      <div className="hero-shade" />
      <div className="hero-content shell">
        <p className="hero-kicker">Thiết kế · Sản xuất · Thi công nội thất</p>
        <h1 id="hero-title">Kiến tạo không gian <span><span className="sr-only">– </span>Nâng tầm <span className="hero-line">phong cách sống</span></span></h1>
        <p className="hero-description">Từ ý tưởng đến từng chi tiết hoàn thiện, dành riêng cho cách bạn sống.</p>
        <div className="hero-actions">
          <Action href="#du-an" variant="light">Khám phá dự án</Action>
          <Action href="#lien-he" variant="outline">Nhận tư vấn thiết kế</Action>
        </div>
      </div>
      <div className="hero-bottom shell">
        <a className="hero-scroll" href="#gioi-thieu"><ArrowDown size={17} aria-hidden="true" /> Khám phá thêm</a>
        <small>Không gian minh họa</small>
      </div>
    </section>

    <section id="gioi-thieu" className="section shell about" aria-labelledby="about-title">
      <div className="about-copy" data-reveal>
        <SectionHeading label={`Về ${site.name}`} id="about-title">Không gian bắt đầu<br />từ cách bạn sống.</SectionHeading>
        <p>{site.name} kết nối tư vấn thiết kế, sản xuất và thi công trong một quá trình liền mạch. Mỗi phương án bắt đầu bằng việc lắng nghe thói quen, nhu cầu và mong muốn của người sử dụng.</p>
        <p>Chúng tôi theo đuổi những không gian có thể sống cùng lâu dài, với công năng rõ ràng, ánh sáng được cân nhắc và vật liệu phù hợp với đời sống hằng ngày.</p>
        <EditorialLink href="#nang-luc">Tìm hiểu cách chúng tôi làm việc</EditorialLink>
        {site.metrics.length > 0 && <dl className="about-metrics">{site.metrics.map((item) => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>}
      </div>
      <figure className="about-image" data-reveal><PhotoFrame photo={photos.studio} className="reveal-photo" sizes="(max-width: 760px) 92vw, 49vw" /><figcaption>Không gian làm việc minh họa</figcaption></figure>
    </section>

    <section id="dich-vu" className="section service-section" aria-labelledby="service-title">
      <div className="shell">
        <div className="section-intro" data-reveal>
          <SectionHeading label="Dịch vụ" id="service-title">Từ bản vẽ đến<br />không gian hoàn thiện.</SectionHeading>
          <p>Chọn phạm vi phù hợp với công trình của bạn, từ thiết kế một phần đến triển khai trọn gói.</p>
        </div>
        <div className="service-grid">
          {services.map((item, index) => <article className="service-item" key={item.slug} data-reveal>
            <Link href={`/dich-vu/${item.slug}`} className="service-image-link" aria-label={`Xem chi tiết ${item.name.toLowerCase()}`}>
              <PhotoFrame photo={item.photo} className="reveal-photo" sizes={`(max-width: 620px) 90vw, (max-width: 760px) 44vw, ${index < 2 ? "44vw" : "29vw"}`} />
            </Link>
            <h3>{item.name}</h3><p>{item.description}</p>
            <EditorialLink href={`/dich-vu/${item.slug}`}>Xem chi tiết<span className="sr-only"> {item.name.toLowerCase()}</span></EditorialLink>
          </article>)}
        </div>
        <p className="image-credit">Hình ảnh minh họa dịch vụ</p>
      </div>
    </section>

    <section id="du-an" className="section shell" aria-labelledby="portfolio-title">
      <div className="section-intro" data-reveal>
        <SectionHeading label="Hồ sơ thiết kế" id="portfolio-title">Dự án tiêu biểu</SectionHeading>
        {projects.some((project) => project.sample) && <p>Các phương án minh họa cách tổ chức công năng, ánh sáng và vật liệu cho từng loại công trình.</p>}
      </div>
      <Portfolio />
    </section>

    <section id="quy-trinh" className="section process-section" aria-labelledby="process-title">
      <div className="shell process-layout">
        <div data-reveal>
          <SectionHeading label="Quy trình" id="process-title">Từng bước,<br />từ ý tưởng đến bàn giao.</SectionHeading>
          <p>Các mốc trao đổi và duyệt phương án giúp bạn theo dõi công việc trong suốt quá trình thực hiện.</p>
          <Action href="#lien-he">Trao đổi về công trình</Action>
        </div>
        <ol className="timeline">
          {processSteps.map(([title, description], index) => <li key={title} data-reveal>
            <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><div><h3>{title}</h3><p>{description}</p></div>
          </li>)}
        </ol>
      </div>
    </section>

    <section id="nang-luc" className="capability" aria-labelledby="capability-title">
      <figure data-reveal><PhotoFrame photo={photos.material} className="reveal-photo" sizes="(max-width: 850px) 100vw, 49vw" /><figcaption>Chi tiết vật liệu minh họa</figcaption></figure>
      <div className="capability-copy" data-reveal>
        <SectionHeading label="Năng lực triển khai" id="capability-title">Chăm chút từng<br />chi tiết hoàn thiện.</SectionHeading>
        <dl>{capabilities.map(([title, description]) => <div key={title}><dt>{title}</dt><dd>{description}</dd></div>)}</dl>
      </div>
    </section>

    {site.reviews.length > 0 && <section className="section shell reviews" aria-labelledby="reviews-title">
      <SectionHeading id="reviews-title">Cảm nhận khách hàng</SectionHeading>
      {site.reviews.map((item) => <figure key={item.quote}><blockquote>“{item.quote}”</blockquote><figcaption>{item.author}{item.context && ` · ${item.context}`}</figcaption></figure>)}
    </section>}

    <section id="tin-tuc" className="section shell" aria-labelledby="journal-title">
      <div className="section-intro" data-reveal>
        <SectionHeading label="Tin tức & cảm hứng" id="journal-title">Góc nhìn về không gian</SectionHeading>
        <p>Những điều đáng cân nhắc khi chọn vật liệu, bố trí ánh sáng và thiết kế nhà ở.</p>
      </div>
      <div className="journal-grid">
        {articles.map((item) => <article key={item.slug} data-reveal>
          <Link className="journal-link" href={`/tin-tuc/${item.slug}`}>
            <PhotoFrame photo={item.photo} className="reveal-photo" sizes="(max-width: 620px) 90vw, 30vw" />
            <p className="project-meta">{item.category}</p>
            <h3>{item.title}<ArrowUpRight size={20} aria-hidden="true" /></h3>
            <p>{item.summary}</p>
          </Link>
        </article>)}
      </div>
    </section>

    <section id="lien-he" className="section contact-section" aria-labelledby="contact-title">
      <div className="shell contact-grid">
        <div data-reveal>
          <SectionHeading label="Đặt lịch tư vấn" id="contact-title">Cùng kiến tạo không gian dành riêng cho bạn</SectionHeading>
          <p>Chia sẻ loại công trình, ngân sách và điều bạn đang cần. Những thông tin này giúp chúng tôi chuẩn bị cho buổi trao đổi đầu tiên.</p>
          <ContactLinks />
        </div>
        <Consultation />
      </div>
    </section>
  </main>;
}

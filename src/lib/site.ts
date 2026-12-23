type Link = { label: string; href: string };
type Review = { quote: string; author: string; context?: string };

export const site = {
  name: "Nếp",
  descriptor: "KIẾN TRÚC & NỘI THẤT",
  title: "Tư vấn, thiết kế và thi công nội thất",
  description: "Tư vấn thiết kế, sản xuất và thi công nội thất trọn gói cho không gian sống và làm việc.",
  url: process.env.SITE_URL?.trim().replace(/\/+$/, "") || "",
  legalName: "",
  hotline: "",
  email: "",
  zaloUrl: "",
  showroom: "",
  showroomUrl: "",
  social: [] as Link[],
  reviews: [] as Review[],
  metrics: [] as { value: string; label: string }[],
};

export const navigation = [
  ["Trang chủ", "trang-chu"],
  ["Giới thiệu", "gioi-thieu"],
  ["Dịch vụ", "dich-vu"],
  ["Dự án", "du-an"],
  ["Quy trình", "quy-trinh"],
  ["Tin tức", "tin-tuc"],
  ["Liên hệ", "lien-he"],
] as const;

export const cover = {
  src: "/images/hero.webp",
  alt: "Phòng khách biệt thự ốp gỗ óc chó, nhìn ra khu vườn qua hệ cửa kính cao sát trần",
};

export function metadataFor(title: string, description: string, path: string, image = cover.src, index = true) {
  return {
    title,
    description,
    alternates: site.url ? { canonical: path } : undefined,
    robots: { index: Boolean(site.url) && index, follow: true },
    openGraph: {
      title, description, url: site.url ? path : undefined, locale: "vi_VN",
      siteName: site.name, images: site.url ? [{ url: image, alt: title }] : undefined,
    },
  };
}

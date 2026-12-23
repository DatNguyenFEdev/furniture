import { notFound } from "next/navigation";
import { DetailContact, DetailHeader } from "@/components/detail";
import { services } from "@/lib/content";
import { metadataFor } from "@/lib/site";

type Props = { params: { slug: string } };
export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export function generateMetadata({ params }: Props) {
  const service = services.find(({ slug }) => slug === params.slug);
  if (!service) notFound();
  return metadataFor(service.name, service.description, `/dich-vu/${service.slug}`, service.photo.src);
}

export default function ServicePage({ params }: Props) {
  const service = services.find(({ slug }) => slug === params.slug);
  if (!service) notFound();

  return <main id="noi-dung" className="detail-page">
    <DetailHeader label="Tất cả dịch vụ" backHref="/#dich-vu" title={service.name} description={service.description} photo={service.photo} caption="Hình ảnh minh họa dịch vụ" />
    <div className="shell detail-body">
      <section><h2>Cách triển khai</h2><p>{service.detail}</p></section>
      <section><h2>Phạm vi công việc</h2><ul>{service.items.map((item) => <li key={item}>{item}</li>)}</ul></section>
    </div>
    <DetailContact />
  </main>;
}

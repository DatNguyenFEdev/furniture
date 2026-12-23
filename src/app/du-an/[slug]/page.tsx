import { notFound } from "next/navigation";
import { DetailContact, DetailHeader } from "@/components/detail";
import { Gallery } from "@/components/portfolio";
import { EditorialLink } from "@/components/ui";
import { projects } from "@/lib/content";
import { metadataFor } from "@/lib/site";

type Props = { params: { slug: string } };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export function generateMetadata({ params }: Props) {
  const item = projects.find(({ slug }) => slug === params.slug);
  if (!item) notFound();
  return metadataFor(item.name, item.concept, `/du-an/${item.slug}`, item.images[0].src, !item.sample);
}

export default function ProjectPage({ params }: Props) {
  const index = projects.findIndex(({ slug }) => slug === params.slug);
  if (index < 0) notFound();
  const item = projects[index];
  const next = projects[(index + 1) % projects.length];

  return <main id="noi-dung" className="detail-page">
    <DetailHeader label="Xem các dự án" backHref="/#du-an" title={item.name}
      description={[item.category, item.style, item.location, item.area].filter(Boolean).join(" · ")}
      photo={item.images[0]} caption={item.sample ? "Phương án thiết kế và hình ảnh minh họa" : undefined} />
    <div className="shell detail-body">
      <section><h2>Ý tưởng thiết kế</h2><p>{item.concept}</p></section>
      <section><h2>Vật liệu</h2><p>{item.materials}</p></section>
      <section><h2>Giải pháp không gian</h2><p>{item.solution}</p></section>
    </div>
    <Gallery images={item.images} />
    {next.slug !== item.slug && <div className="shell next-project"><EditorialLink href={`/du-an/${next.slug}`}>Xem tiếp {next.name}</EditorialLink></div>}
    <DetailContact />
  </main>;
}

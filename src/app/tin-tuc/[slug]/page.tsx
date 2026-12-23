import { notFound } from "next/navigation";
import { DetailContact, DetailHeader } from "@/components/detail";
import { articles } from "@/lib/content";
import { metadataFor } from "@/lib/site";

type Props = { params: { slug: string } };
export const dynamicParams = false;
export const generateStaticParams = () => articles.map(({ slug }) => ({ slug }));

export function generateMetadata({ params }: Props) {
  const article = articles.find(({ slug }) => slug === params.slug);
  if (!article) notFound();
  return { ...metadataFor(article.title, article.summary, `/tin-tuc/${article.slug}`, article.photo.src), category: article.category };
}

export default function JournalPage({ params }: Props) {
  const article = articles.find(({ slug }) => slug === params.slug);
  if (!article) notFound();

  return <main id="noi-dung" className="detail-page">
    <article>
      <DetailHeader label="Góc nhìn về không gian" backHref="/#tin-tuc" title={article.title} description={article.summary} photo={article.photo} caption={`${article.category} · Ảnh minh họa`} />
      <div className="shell article-body">{article.sections.map(([title, body]) => <section key={title}><h2>{title}</h2><p>{body}</p></section>)}</div>
    </article>
    <DetailContact />
  </main>;
}

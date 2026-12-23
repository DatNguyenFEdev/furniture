import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Photo } from "@/lib/content";
import { Action, PhotoFrame } from "./ui";

export function DetailHeader({ label, backHref, title, description, photo, caption }: {
  label: string; backHref: string; title: string; description?: string; photo?: Photo; caption?: string;
}) {
  return <header className="shell detail-header">
    <Link className="back-link" href={backHref}><ArrowLeft size={17} aria-hidden="true" /> {label}</Link>
    <h1>{title}</h1>
    {description && <p>{description}</p>}
    {photo && <figure><PhotoFrame photo={photo} sizes="(max-width: 700px) 92vw, 89vw" priority />{caption && <figcaption>{caption}</figcaption>}</figure>}
  </header>;
}

export function DetailContact() {
  return <aside className="detail-contact">
    <div className="shell"><h2>Cùng trao đổi về công trình của bạn</h2><Action href="/#lien-he" variant="solid">Đặt lịch tư vấn</Action></div>
  </aside>;
}

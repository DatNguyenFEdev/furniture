import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import type { Photo } from "@/lib/content";
import { site } from "@/lib/site";

export function Brand() {
  return <Link className="brand" href="/" aria-label={`${site.name} — Trang chủ`}>
    <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
    <span><strong>{site.name}</strong><small>{site.descriptor}</small></span>
  </Link>;
}

export function PhotoFrame({ photo, sizes, className = "", priority = false }: {
  photo: Photo; sizes: string; className?: string; priority?: boolean;
}) {
  return <div className={`photo ${className}`}>
    <Image src={photo.src} alt={photo.alt} fill sizes={sizes} priority={priority} />
  </div>;
}

export function Action({ href, children, variant = "text" }: {
  href: string; children: React.ReactNode; variant?: "text" | "solid" | "light" | "outline";
}) {
  return <Link href={href} className={`action action-${variant} ts-button`}>
    <span>{children}</span><ArrowDownRight size={17} aria-hidden="true" />
  </Link>;
}

export function SectionHeading({ label, id, children }: { label?: string; id: string; children: React.ReactNode }) {
  return <div className="section-heading">
    {label && <p className="section-label">{label}</p>}
    <h2 id={id}>{children}</h2>
  </div>;
}

export function EditorialLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link className="editorial-link" href={href}><span>{children}</span><ArrowRight size={18} aria-hidden="true" /></Link>;
}

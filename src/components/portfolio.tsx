"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, X } from "lucide-react";
import { categories, projects, type Category, type Photo } from "@/lib/content";
import { PhotoFrame } from "./ui";

export function Portfolio() {
  const [category, setCategory] = useState<Category | "Tất cả">("Tất cả");
  const matches = category === "Tất cả" ? projects : projects.filter((project) => project.category === category);

  return <>
    <div className="filters" role="group" aria-label="Lọc theo loại công trình">
      {(["Tất cả", ...categories] as const).map((label) => (
        <button key={label} type="button" aria-pressed={category === label} onClick={() => setCategory(label)}>{label}</button>
      ))}
    </div>
    <p className="sr-only" role="status">{matches.length} phương án</p>
    {matches.length === 0 && <p className="portfolio-empty">Chưa có hồ sơ cho loại công trình này.</p>}
    <div key={category} className={`portfolio-grid ${matches.length === 1 ? "portfolio-single" : ""}`}>
      {matches.map((project) => (
        <Link key={project.slug} className="project" href={`/du-an/${project.slug}`}>
          <PhotoFrame photo={project.images[0]} sizes="(max-width: 700px) 92vw, (max-width: 1100px) 54vw, 740px" />
          <div className="project-line">
            <div>
              <p className="project-meta">{[project.category, project.style, project.location, project.area].filter(Boolean).join(" · ")}</p>
              <h3>{project.name}</h3>
            </div>
            <ArrowUpRight size={22} aria-hidden="true" />
          </div>
        </Link>
      ))}
    </div>
  </>;
}

export function Gallery({ images }: { images: Photo[] }) {
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const start = useRef<number | null>(null);

  function step(direction: number) {
    setIndex((current) => (current + direction + images.length) % images.length);
  }

  useEffect(() => {
    const modal = dialog.current;
    return () => { if (modal?.open) modal.close(); };
  }, []);

  return <section className="shell gallery" aria-labelledby="gallery-title">
    <h2 id="gallery-title">Thư viện hình ảnh</h2>
    <div className="gallery-grid">
      {images.map((photo, position) => <button type="button" key={photo.src} className="gallery-tile" aria-label={`Xem ảnh toàn màn hình: ${photo.alt}`} onClick={(event) => {
        trigger.current = event.currentTarget;
        setIndex(position);
        dialog.current?.showModal();
      }}>
        <PhotoFrame photo={photo} sizes="(max-width: 700px) 90vw, 40vw" />
        <span aria-hidden="true"><Maximize2 size={19} /></span>
      </button>)}
    </div>
    <dialog className="lightbox" ref={dialog} aria-label="Ảnh toàn màn hình" onClose={() => trigger.current?.focus({ preventScroll: true })}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          step(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}>
      <div className="lightbox-head">
        <p role="status">Ảnh {index + 1} / {images.length}</p>
        <button type="button" autoFocus aria-label="Đóng thư viện" onClick={() => dialog.current?.close()}><X aria-hidden="true" /></button>
      </div>
      <div className="lightbox-image" onTouchStart={(event) => { start.current = event.touches[0].clientX; }} onTouchEnd={(event) => {
        const end = event.changedTouches[0].clientX;
        if (start.current !== null && Math.abs(end - start.current) > 55) step(end < start.current ? 1 : -1);
        start.current = null;
      }}>
        <Image src={images[index].src} alt={images[index].alt} fill sizes="96vw" />
      </div>
      <div className="lightbox-controls">
        <button type="button" aria-label="Ảnh trước" onClick={() => step(-1)}><ArrowLeft aria-hidden="true" /></button>
        <p>{images[index].alt}</p>
        <button type="button" aria-label="Ảnh tiếp theo" onClick={() => step(1)}><ArrowRight aria-hidden="true" /></button>
      </div>
    </dialog>
  </section>;
}

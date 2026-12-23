"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowDownRight, Menu, X } from "lucide-react";
import { navigation } from "@/lib/site";
import { Brand } from "./ui";

export function Header() {
  const pathname = usePathname();
  const home = pathname === "/";
  const [active, setActive] = useState("trang-chu");
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function update() {
      if (!home) return;
      const current = [...navigation].reverse().find(([, id]) => {
        const section = document.getElementById(id);
        return section && section.getBoundingClientRect().top <= 145;
      });
      setActive(current?.[1] ?? "trang-chu");
    }

    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => { update(); frame = 0; });
    };
    const desktop = matchMedia("(min-width: 1081px)");
    const onResize = () => { if (desktop.matches) dialog.current?.close(); };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    desktop.addEventListener("change", onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      desktop.removeEventListener("change", onResize);
    };
  }, [home]);

  function menuLinks(mobile = false) {
    return navigation.map(([label, id]) => (
      <Link
        key={id}
        href={id === "trang-chu" ? (home ? "#trang-chu" : "/") : `/#${id}`}
        aria-current={home && active === id ? "location" : undefined}
        onClick={mobile ? () => dialog.current?.close() : undefined}
      >
        {label}
      </Link>
    ));
  }

  return <header className="site-header" data-site-header={home ? "home" : "inner"} suppressHydrationWarning>
    <div className="header-inner">
      <Brand />
      <nav aria-label="Điều hướng chính" className="desktop-nav">{menuLinks()}</nav>
      <Link className="header-cta" href="/#lien-he">Đặt lịch tư vấn <ArrowDownRight size={16} aria-hidden="true" /></Link>
      <button className="menu-toggle" type="button" ref={trigger} aria-label="Mở menu" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
        <Menu size={25} aria-hidden="true" />
      </button>
    </div>
    <dialog id="menu" ref={dialog} className="mobile-menu" aria-label="Điều hướng chính" onClose={() => trigger.current?.focus({ preventScroll: true })}>
      <div className="mobile-menu-top"><Brand /><button type="button" className="menu-toggle" autoFocus aria-label="Đóng menu" onClick={() => dialog.current?.close()}><X size={25} aria-hidden="true" /></button></div>
      <nav aria-label="Menu di động">{menuLinks(true)}</nav>
      <Link className="action action-solid" href="/#lien-he" onClick={() => dialog.current?.close()}>Đặt lịch tư vấn <ArrowDownRight size={16} aria-hidden="true" /></Link>
    </dialog>
  </header>;
}

"use client";
import { useRef, useEffect } from "react";
import Link from "next/link";
import { useAuth } from "@/components/context/AuthContext";

const menuGuest = [
  { href: "/login", label: "Нэвтрэх" },
  { href: "/shop", label: "ДЭЛГҮҮР" },
  { href: "/workshop", label: "AI Workshop" },
  { href: "/work-with-us", label: "Хамтран ажиллах" },
  { href: "/q-and-a", label: "Асуулт & Хариулт" },
];
const menuUser = [
  { href: "/orders", label: "Захиалга шалгах" },
  { href: "/my-page", label: "Миний хуудас" },
  { href: "/shop", label: "ДЭЛГҮҮР" },
  { href: "/workshop", label: "AI Workshop" },
  { href: "/work-with-us", label: "Хамтран ажиллах" },
  { href: "/q-and-a", label: "Асуулт & Хариулт" },
];

export default function Sidebar({ open, onCloseAction }: { open: boolean; onCloseAction: () => void }) {
  const { user, signOut } = useAuth();
  const mountedRef = useRef(false);

  useEffect(() => {
    mountedRef.current = true;
    return () => { mountedRef.current = false; };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseAction();
    };
    window.addEventListener("keydown", handleEsc);
    return () => {
      window.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [open, onCloseAction]);

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-200 ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={onCloseAction}
        aria-hidden="true"
      />
      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-80 max-w-full border-r border-moss/30 bg-ocean text-sand shadow-xl transition-transform duration-200 ${open ? "translate-x-0" : "-translate-x-full"}`}
        tabIndex={-1}
        aria-label="Sidebar menu"
      >
        {/* Top: Logo & close */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-moss/20">
          <Link href="/" onClick={onCloseAction} className="font-serif text-xl tracking-wide text-sand hover:text-moss transition">
            Lucy Gray R
          </Link>
          <button onClick={onCloseAction} aria-label="Close sidebar" className="group p-2">
            <span className="block w-6 h-0.5 bg-sand mb-1 group-hover:bg-moss transition" />
            <span className="block w-6 h-0.5 bg-sand mb-1 group-hover:bg-moss transition" />
            <span className="block w-6 h-0.5 bg-sand group-hover:bg-moss transition" />
          </button>
        </div>
        {/* Middle: Account state & menu */}
        <div className="flex-1 flex flex-col px-6 py-8 gap-6">
          {!user ? (
            <>
              <div className="mb-2 text-moss text-xs uppercase tracking-widest">Creative AI Studio</div>
              <nav className="flex flex-col gap-2">
                {menuGuest.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded px-2 py-2 text-base font-light hover:bg-moss hover:text-sand transition flex items-center gap-2"
                    onClick={onCloseAction}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </>
          ) : (
            <>
              <div className="mb-2 text-moss text-xs uppercase tracking-widest">
                Сайн байна уу, <span className="font-semibold text-sand">{user.user_metadata?.name || user.email}</span>
              </div>
              <nav className="flex flex-col gap-2">
                {menuUser.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded px-2 py-2 text-base font-light hover:bg-moss hover:text-sand transition flex items-center gap-2"
                    onClick={onCloseAction}
                  >
                    {item.label}
                  </Link>
                ))}
                <button
                  onClick={() => { signOut(); onCloseAction(); }}
                  className="rounded px-2 py-2 text-base font-light text-left hover:bg-moss hover:text-sand transition"
                >
                  Гарах
                </button>
              </nav>
            </>
          )}
        </div>
        {/* Bottom: Language/copyright */}
        <div className="px-6 py-4 border-t border-moss/20 text-xs flex items-center justify-between text-moss">
          <span>© {new Date().getFullYear()} Lucy Gray R</span>
          <div className="flex gap-2">
            <button className="px-2 py-1 rounded hover:bg-moss hover:text-sand transition">MN</button>
            <button className="px-2 py-1 rounded hover:bg-moss hover:text-sand transition">KR</button>
            <button className="px-2 py-1 rounded hover:bg-moss hover:text-sand transition">EN</button>
          </div>
        </div>
      </aside>
      {/* Open icon (top left) */}
      {!open && (
        <button
          onClick={onCloseAction}
          className="fixed top-5 left-5 z-50 flex flex-col justify-center items-center gap-2.5 p-2 bg-ocean/80 rounded-full border border-moss/30 hover:bg-moss transition group"
          aria-label="Open sidebar"
        >
          <span className="block w-8 h-0.5 rounded-full bg-sand group-hover:bg-moss transition-all duration-200 shadow-sm" />
          <span className="block w-8 h-0.5 rounded-full bg-sand group-hover:bg-moss transition-all duration-200 shadow-sm" />
        </button>
      )}
    </>
  );
}

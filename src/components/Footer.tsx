import Image from "next/image";
import Link from "next/link";

const links = [
  { label: "Shop", href: "/shop" },
  { label: "Q&A", href: "/q-and-a" },
  { label: "Legal", href: "/legal" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Work with us", href: "/work-with-us" },
];

const socials = [
  { label: "Instagram", href: "https://instagram.com/", icon: "/images/instagram.svg" },
  { label: "Facebook", href: "https://facebook.com/", icon: "/images/facebook.svg" },
  { label: "LinkedIn", href: "https://linkedin.com/", icon: "/images/linkedin.svg" },
];

export default function Footer() {
  return (
    <footer className="bg-[var(--sand)] border-t border-line py-10 mt-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6 flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
        {/* Branding */}
        <div className="flex flex-col items-center md:items-start gap-3">
          <Image src="/images/logo.png" alt="Lucy Gray R logo" width={64} height={64} className="h-16 w-auto object-contain" />
          <span className="font-serif text-xl text-ocean">Lucy Gray R</span>
        </div>
        {/* Links */}
        <nav className="flex flex-wrap justify-center gap-4 md:gap-6 text-sm text-ink/80">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-ocean transition">
              {link.label}
            </Link>
          ))}
        </nav>
        {/* Socials & Language */}
        <div className="flex flex-col items-center md:items-end gap-4">
          <div className="flex gap-3">
            {socials.map((social) => (
              <a key={social.href} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label} className="hover:opacity-80">
                <Image src={social.icon} alt={social.label} width={28} height={28} />
              </a>
            ))}
          </div>
          <div className="flex gap-2 mt-2">
            <button className="text-xs px-2 py-1 rounded bg-[var(--ocean)] text-[var(--sand)]">MN</button>
            <button className="text-xs px-2 py-1 rounded border border-[var(--ocean)] text-[var(--ocean)]">EN</button>
          </div>
        </div>
      </div>
      <div className="mt-8 text-center text-xs text-ink/50 flex flex-col gap-2 items-center">
        <div className="italic text-[var(--muted)] max-w-xl mx-auto">
          <span className="font-serif text-base text-[var(--ocean)] block mb-1">“All Images On This Site Were Created Using AI”</span>
          <span className="block">— Lucy Gray R, Founder</span>
        </div>
        <div className="text-xs text-ink/50 mt-2">
          © {new Date().getFullYear()} Lucy Gray R. Made with AI &amp; human creativity.
        </div>
      </div>
    </footer>
  );
}

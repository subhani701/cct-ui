import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-ink text-white/60 px-6 pt-20 pb-8 border-t border-white/10">
      <div className="max-w-content mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr] gap-12 pb-12 border-b border-white/10">
        <div>
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/logo.jpg"
              alt="CCT"
              width={80}
              height={80}
              className="w-10 h-10 rounded-full object-cover ring-1 ring-white/15"
            />
            <span className="font-semibold tracking-brand text-[13px] text-canvas">CCT</span>
          </Link>
          <p className="mt-5 text-sm leading-[1.8] text-white/45 max-w-[280px]">
            Chiranjeevi Charitable Trust. A distinguished humanitarian institution,
            founded 1998. Registered in Hyderabad, India.
          </p>
        </div>
        <FooterCol
          title="Give"
          items={[
            ["Donate Money", "/donate"],
            ["Give Blood", "/give-blood"],
            ["Pledge Eyes", "/pledge-eyes"],
            ["Donate Items", "/donate-items"],
            ["Emergency Request", "/emergency"],
          ]}
        />
        <FooterCol
          title="Explore"
          items={[
            ["Home", "/"],
            ["Impact Ledger", "/impact"],
            ["Community", "/community"],
            ["Blog", "/blog"],
            ["Certificates", "/certificates"],
          ]}
        />
        <FooterCol
          title="Trust"
          items={[
            ["Transparency", "/transparency"],
            ["FCRA Info", "/transparency"],
            ["80G Info", "/transparency"],
            ["Media & Performance", "/media"],
            ["Contact", "/contact"],
          ]}
        />
      </div>
      <div className="max-w-content mx-auto mt-8 flex flex-col md:flex-row justify-between gap-3 text-[11px] tracking-[0.12em] uppercase text-white/45 font-medium">
        <span>© 2026 Chiranjeevi Charitable Trust. All rights reserved.</span>
        <span>Built by VoltusWave AI Solutions</span>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: [string, string][] }) {
  return (
    <div>
      <h5 className="text-[11px] tracking-[0.2em] uppercase text-gold font-semibold mb-6">
        {title}
      </h5>
      <ul className="space-y-3.5">
        {items.map(([label, href]) => (
          <li key={label} className="text-[13px]">
            <Link href={href} className="hover:text-gold transition-colors">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

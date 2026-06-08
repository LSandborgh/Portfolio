import { SectionTitle } from '../components/SectionTitle';

interface ContactRowProps {
  label: string;
  href: string;
  text: string;
  external?: boolean;
}

function ContactRow({ label, href, text, external = false }: ContactRowProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-baseline gap-1 md:gap-6 py-4 border-b border-gray-800">
      <span className="text-xs uppercase tracking-[0.2em] text-gray-500 font-medium md:w-24 shrink-0">
        {label}
      </span>
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className="text-gray-200 hover:text-green-400 transition-colors"
      >
        {text}
      </a>
    </div>
  );
}

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <div className="container mx-auto px-8 py-20 max-w-2xl">
        <SectionTitle
          preTitle="Get in touch"
          title="Contact"
          subTitle="Open to fullstack and frontend roles. Also happy to talk about interesting problems in general."
        />
        <div className="flex flex-col gap-6 mt-10">
          <ContactRow label="Email" href="mailto:lukas.sandborgh@gmail.com" text="lukas.sandborgh@gmail.com" />
          <ContactRow
            label="LinkedIn"
            href="https://linkedin.com/in/lukas-sandborgh"
            text="linkedin.com/in/lukas-sandborgh"
            external
          />
          <ContactRow
            label="GitHub"
            href="https://github.com/LSandborgh"
            text="github.com/LSandborgh"
            external
          />
        </div>
      </div>
    </main>
  );
}

interface SectionTitleProps {
  preTitle?: string;
  title: string;
  subTitle?: string;
  id?: string;
  align?: 'left' | 'center';
}

export function SectionTitle({ preTitle, title, subTitle, id, align = 'left' }: SectionTitleProps) {
  const alignClass = align === 'center' ? 'text-center items-center' : 'text-left items-start';
  return (
    <div id={id} className={`flex flex-col ${alignClass} mb-10 scroll-mt-24`}>
      {preTitle && (
        <p className="text-xs uppercase tracking-[0.2em] text-green-400 mb-3 font-mono">
          &gt; {preTitle}
        </p>
      )}
      <h2 className="font-heading text-3xl md:text-4xl text-green-400">{title}</h2>
      {subTitle && (
        <p className="text-gray-400 mt-3 max-w-xl">{subTitle}</p>
      )}
    </div>
  );
}

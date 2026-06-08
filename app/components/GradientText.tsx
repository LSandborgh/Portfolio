interface GradientTextProps {
  children: React.ReactNode;
  className?: string;
}

export function GradientText({ children, className = '' }: GradientTextProps) {
  return (
    <span className={`font-heading text-green-400 ${className}`}>
      {children}
    </span>
  );
}

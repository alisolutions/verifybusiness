import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "outline" | "outline-white";
  children: React.ReactNode;
  showArrow?: boolean;
  type?: "button" | "submit";
  className?: string;
}

export default function Button({ href, onClick, variant = "primary", children, showArrow, type = "button", className = "" }: ButtonProps) {
  const cls = `btn-${variant} ${className}`;

  if (href) {
    return (
      <Link href={href} className={cls}>
        {children}
        {showArrow && <ArrowRight size={16} />}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} className={cls}>
      {children}
      {showArrow && <ArrowRight size={16} />}
    </button>
  );
}

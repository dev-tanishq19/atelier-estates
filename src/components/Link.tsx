import { forwardRef, type AnchorHTMLAttributes } from "react";

interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  className?: string;
  children: React.ReactNode;
}

const Link = forwardRef<HTMLAnchorElement, LinkProps>(({ className, children, ...rest }, ref) => (
  <a ref={ref} className={className} {...rest}>
    {children}
  </a>
));

Link.displayName = "Link";

export default Link;

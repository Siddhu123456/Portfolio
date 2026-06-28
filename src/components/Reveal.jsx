import useReveal from "../hooks/useReveal";

/**
 * Wraps any element with a fade+slide-up reveal on scroll.
 * Props: as (tag), className, style, children, ...rest
 */
export default function Reveal({ as: Tag = "div", className = "", style = {}, children, ...rest }) {
  const ref = useReveal();
  return (
    <Tag ref={ref} className={className} style={style} {...rest}>
      {children}
    </Tag>
  );
}

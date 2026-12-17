import styles from "./Divider.module.css";

type DividerProps = {
  className?: string;
};

/** Thin horizontal rule in the muted text colour. Spacing comes from the parent. */
export function Divider({ className }: DividerProps) {
  return <hr className={[styles.divider, className].filter(Boolean).join(" ")} />;
}

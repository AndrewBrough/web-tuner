import type { ButtonHTMLAttributes } from "react";
import styles from "./Button.module.css";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** "filled" adds the note-colour background, e.g. for a selected item. */
  variant?: "plain" | "filled";
};

/** Rounded pill button that grows with its content. */
export function Button({
  variant = "plain",
  type = "button",
  className,
  ...props
}: ButtonProps) {
  const classes = [styles.button, styles[variant], className]
    .filter(Boolean)
    .join(" ");

  return <button type={type} className={classes} {...props} />;
}

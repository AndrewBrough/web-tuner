import type { ButtonHTMLAttributes } from "react";
import styles from "./Button.module.css";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  /**
   * "filled" adds the fill-colour background, e.g. for a selected item.
   * "go" pulses a success-green background; "stop" is warning red.
   */
  variant?: "plain" | "filled" | "go" | "stop";
  size?: "md" | "lg";
  /** Springy shrink-and-grow on press. Always on for "go" and "stop". */
  bounce?: boolean;
};

/** Rounded pill button that grows with its content. */
export function Button({
  variant = "plain",
  size = "md",
  bounce = false,
  type = "button",
  className,
  ...props
}: ButtonProps) {
  const classes = [
    styles.button,
    styles[variant],
    styles[size],
    bounce && styles.bounce,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return <button type={type} className={classes} {...props} />;
}

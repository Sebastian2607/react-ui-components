import React from "react";
import styles from "./Button.module.css"

// Tipo para permitir propiedades de anchor o boton
type DelegatedProps = React.ButtonHTMLAttributes<HTMLButtonElement> & React.AnchorHTMLAttributes<HTMLAnchorElement> 

// Tipo para los props del boton
type ButtonProps = DelegatedProps & {
  variant?: "default" | "secondary" | "outline",
  size?: "default" | "sm" | "lg" | "icon"
  href?: string | undefined,
  icon?: React.ReactNode | undefined,
  children?: React.ReactNode | undefined,
}

function Button({
  variant = "default", 
  size = "default", 
  href, 
  icon, 
  children, 
  ...delegated
}: ButtonProps) {
  // Verificar si es un anchor o boton
  const Component = typeof href === "string" ? "a" : "button"
 
  // Estilos del boton
  const buttonStyles = {
    "--background-color-base": `var(--background-color-${variant})`,
    "--background-color-hover": `var(--background-color-hover-${variant})`,
    "--background-color-active": `var(--background-color-active-${variant})`,
    "--background-color-disable": `var(--background-color-disable-${variant})`,

    "--button-text-color": `var(--button-text-color-${variant})`,

    "--button-width": `var(--button-width-${size})`,
    "--button-height": `var(--button-height-${size})`,

    "--button-border": variant === "outline" ? "var(--border)" : "none",
  } as React.CSSProperties;

  console.log(buttonStyles)

  // El boton
  return (
    <Component 
      className={styles.button}
      style={buttonStyles} 
      href={href} 
      {...delegated}
    >
      {icon && (<span className={styles.icon}>{icon}</span>)}
      {children || null}
    </Component> 
  )
}

export default Button
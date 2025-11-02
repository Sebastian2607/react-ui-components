import * as Icons from "lucide-react"
import type { LucideIcon } from "lucide-react"
import Button from "../ButtonComponent/Button";
import styles from "./ButtonForm.module.css"

type FormDataValue = {
  variant: "default" | "secondary" | "outline"
  size: "default" | "sm" | "lg" | "icon"
  disabled: boolean
  href?: string
  icon?: keyof typeof Icons
  content?: string
}

type CreatedButtonListProps = {
  createdButtons: FormDataValue[]
}

function CreatedButtonList({createdButtons}: CreatedButtonListProps) {
  function getIcon(iconName?: keyof typeof Icons) {
  if (!iconName) return undefined

  const IconComponent = Icons[iconName] as LucideIcon

  return <IconComponent />
}

  return (
    <div className={styles["aside-buttons__content"]}>
      {createdButtons.length === 0 && (<p className={styles["aside-buttons__empty"]}>No created buttons yet</p>)}
      {createdButtons.map((button, index) => (
        <Button
          variant={button.variant}
          size={button.size}
          disabled={button.disabled}
          href={button.href}
          icon={getIcon(button.icon)}
          key={index}
        >
          {button.content}
        </Button>
      ))}
    </div>
  )
}

export default CreatedButtonList
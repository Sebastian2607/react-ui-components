import React from "react"
import Field from "./Field"
import CreatedButtonList from "./CreatedButtonList"
import styles from "./ButtonForm.module.css"
import * as Icons from "lucide-react"

// Tipo de la informacion del formulario
type FormDataValue = {
  variant: "default" | "secondary" | "outline",
  size: "default" | "sm" | "lg" | "icon"
  disabled: boolean
  href: string | undefined
  icon: keyof typeof Icons | undefined
  content: string | undefined
}

// Valor inicial del formulario
const initialFormData: FormDataValue = {
  variant: "default",
  size: "default",
  disabled: false,
  href: undefined,
  icon: "Mail",
  content: "Button"
}

function ButtonForm() {
  // Objeto con la informacion del formulario
  const [formData, setFormData] = React.useState(initialFormData)

  // Array con los botones creados
  const [createdButtons, setCreatedButtons] = React.useState<FormDataValue[]>([])

  // Funcion al enviar el formulario
  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    setCreatedButtons(prev => [...prev, formData])
  }

  // Funcion para cambiar el formulario
  function handleChange(event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const {name, value} = event.target
    setFormData({...formData, [name]: name === "disabled" ? value === "true" : value})
  }

  // El formulario y los botones creados
  return (
    <>
      <section className={styles["aside-form"]}>
        <h2 className={styles["aside-form__title"]}>Create Custom Button</h2>
        <form onSubmit={handleSubmit} className={styles["aside-form__content"]}>
          <Field 
            type="select" 
            labelName="Variant" fieldName="variant" 
            value={formData.variant} onChange={handleChange}
            optionQuantity={["default", "secondary", "outline"]}
          />

          <Field 
            type="select" 
            labelName="Size" fieldName="size" 
            value={formData.size} onChange={handleChange}
            optionQuantity={["default", "sm", "lg", "icon"]}
          />

          <Field 
            type="select" 
            labelName="Disabled" fieldName="disabled" 
            value={String(formData.disabled)} onChange={handleChange}
            optionQuantity={["true", "false"]}
          />

          <Field 
            type="input" 
            labelName="Href" fieldName="href" 
            value={formData.href} onChange={handleChange}
          />

          <Field 
            type="input" 
            labelName="Icon" fieldName="icon" 
            value={formData.icon} onChange={handleChange}
          />

          <Field 
            type="input" 
            labelName="Content" fieldName="content" 
            value={formData.content} onChange={handleChange}
          />

          <button className={styles["aside-form__button"]}>Create</button>
        </form>
      </section>
      <section>
        <h2 className={styles["aside-buttons__title"]}>Created buttons</h2>
        <CreatedButtonList createdButtons={createdButtons} />
      </section>
    </>
  )
}

export default ButtonForm
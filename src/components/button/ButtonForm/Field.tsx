import styles from "./ButtonForm.module.css"

type FieldProps = {
  type: "input" | "select",
  labelName: string,
  fieldName: string,
  value: string | undefined,
  onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void,
  optionQuantity?: string[] | undefined
}

function Field({type, labelName, fieldName, value, onChange, optionQuantity}: FieldProps) {
  const Component = type === "select" ? "select" : "input"

  function getCapitalized(text: string) {
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  return (
    <label htmlFor={fieldName} className={styles["aside-form__label"]}>
      {labelName}:
      <Component
        name={fieldName}
        id={fieldName}
        value={value}
        onChange={onChange}
        className={styles["aside-form__input"]}
      >
        {optionQuantity?.map((option, index) => (
          <option value={option} key={index} className={styles["aside-form__option"]}>{getCapitalized(option)}</option>
        ))}
      </Component>
    </label>
  )
}

export default Field
import Button from "../ButtonComponent/Button";
import { Mail } from "lucide-react";
import styles from "./ButtonList.module.css";

function ButtonList() {
  // Las variantes y tamaños del boton
  const buttonVariants = ["default", "secondary", "outline"] as const;
  const buttonSizes = ["default", "sm", "lg", "icon"] as const;

  // Funcion para recibir el texto capitalizado
  function getCapitalized(text: string) {
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  // Los tipos de botones
  return (
    <>
      <h2 className={styles.main__title}>Button Variants & Sizes</h2>
      <table className={styles["main__button-table"]}>
        <thead>
          <th className={styles["button-table__th"]}>Variant | Size</th>
          {buttonSizes.map((size) => (
            <th key={size}>{getCapitalized(size)}</th>
          ))}
        </thead>

        <tbody>
          {buttonVariants.map((variant) => (
            <tr>
              <td className={styles["button-table__variant"]}>
                {getCapitalized(variant)}
              </td>
              {buttonSizes.map((size) => (
                <td className={styles["button-table__td"]} key={size}>
                  <Button
                    variant={variant}
                    size={size}
                    icon={size === "icon" && <Mail />}
                  >
                    {size !== "icon" && "Button"}
                  </Button>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default ButtonList;

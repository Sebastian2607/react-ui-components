import ButtonList from "../ButtonList/ButtonList";
import ButtonForm from "../ButtonForm/ButtonForm";
import styles from "./ButtonIndex.module.css"

// Contenedor de la pagina 
function ButtonIndex() {
  return (
    <div className={styles.grid__container}>
      <header className={styles.header}>Componente {`<Button />`}</header>
      <main className={styles.main}>
        <ButtonList />
      </main>
      <aside className={styles.aside}>
        <ButtonForm />
      </aside>
    </div>
  )
}

export default ButtonIndex
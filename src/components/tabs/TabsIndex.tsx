import { Tabs, TabsList, TabsTrigger, TabsContent } from "./TabsComponent/Tabs"
import * as TabsBase from "./TabsExamples/TabsBase"
import styles from "./Layout.module.css"

function TabsIndex() {
  return (
    <div className={styles.grid__container}>
      <header className={styles.header}>Component {`<Tabs>`}</header>
      <main className={styles.main}>
        <section className={styles.main__section}>
          <h2 className={styles.section__title}>Tab Base</h2>
          <Tabs>
            <TabsList>
              <TabsTrigger value="tab-1">Tab 1</TabsTrigger>
              <TabsTrigger value="tab-2">Tab 2</TabsTrigger>
              <TabsTrigger value="tab-3">Tab 3</TabsTrigger>
            </TabsList>
            <TabsContent value="tab-1"><TabsBase.Example1></TabsBase.Example1></TabsContent>
            <TabsContent value="tab-2"><TabsBase.Example2></TabsBase.Example2></TabsContent>
            <TabsContent value="tab-3"><TabsBase.Example3></TabsBase.Example3></TabsContent>
          </Tabs>
        </section>
        <section className={styles.main__section}>
          <h2 className={styles.section__title}>Tab Merged</h2>
          <Tabs>
            <TabsList>
              <TabsTrigger value="tab-1">Tab 1</TabsTrigger>
              <TabsTrigger value="tab-2">Tab 2</TabsTrigger>
              <article className={styles["section__tabs-button"]}>
                <TabsTrigger value="tab-3">Tab 3</TabsTrigger>
              </article>
            </TabsList>
            <section className={styles["section__tabs-layout"]}>
              <div className={styles["section__tabs-wrapper"]}>
                <aside className={styles["section__tabs-aside"]}>
                  <img src="https://www.coca-cola.com/content/dam/onexp/es/es/comparte-una-coca-cola-con/coca-cola-comparte-con-datos.png" alt="" />
                </aside>
                <main className={styles["section__tabs-elements"]}>
                  <article>
                    <TabsContent value="tab-1"><TabsBase.Example1></TabsBase.Example1></TabsContent>
                  </article>
                  <article>
                    <TabsContent value="tab-2"><TabsBase.Example2></TabsBase.Example2></TabsContent>
                  </article>
                  <article>
                    <TabsContent value="tab-3"><TabsBase.Example3></TabsBase.Example3></TabsContent>
                  </article>
                </main>
              </div>
              <footer className={styles["section__tabs-footer"]}>© 2025 Testito Diprueba. Todos los derechos reservados.</footer>
            </section>
          </Tabs>
        </section>
      </main>
    </div>
  )
}

export default TabsIndex
import React from "react";
import { TabsContext, useTabsContext } from "../TabsContext";
import styles from "./Tabs.module.css"

type TabsChildren = { children: React.ReactNode }

export function Tabs({ children }: TabsChildren) {
  const [tabValue, setTabValue] = React.useState("tab-1");
  const changeTabValue = (value: string) => setTabValue(value)

  return (
    <TabsContext.Provider value={{tabValue, changeTabValue}}>
      <div className={styles.section__tab}>{children}</div>
    </TabsContext.Provider>
  )
}

export function TabsList({ children }: TabsChildren) {
  return (
    <div className={styles["section__tab-list"]}>{children}</div>
  )
}

type TabsTriggerProps = {
  value: string,
  children: React.ReactNode
}

export function TabsTrigger({ value, children }: TabsTriggerProps) {
  const { tabValue, changeTabValue } = useTabsContext()
  const isActive = value === tabValue 

  return (
    <button className={styles["section__tab-trigger"]} onClick={() => changeTabValue(value)} disabled={isActive}>
      {children}
    </button>
  )
}

type TabsContentProps = {
  value: string,
  children: React.ReactNode
}

export function TabsContent({ value, children }: TabsContentProps) {
  const { tabValue } = useTabsContext()
  const isShow = value === tabValue 

  return (
    <>
      {isShow && (
        <div className={styles["section__tab-content"]}>{children}</div>
      )}
    </>
  )
}
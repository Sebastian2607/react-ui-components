import React from "react"

type TabsContextType = {
  tabValue: string,
  changeTabValue: (tab: string) => void
}

export const TabsContext = React.createContext<TabsContextType | null>(null)

export function useTabsContext() {
  const context = React.useContext(TabsContext);
  if (!context) {
    throw new Error("useTabsContext must be used within a <Tabs> component");
  }
  return context;
}
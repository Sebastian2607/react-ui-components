import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import ButtonIndex from './components/button/ButtonIndex/ButtonIndex'
import TabsIndex from './components/tabs/TabsIndex'
import "./index.css"

const router = createBrowserRouter([
  { path: "/button", element: <ButtonIndex /> },
  { path: "/tabs", element: <TabsIndex />}
])

createRoot(document.getElementById('root')!).render(
  <RouterProvider router={router} />
)

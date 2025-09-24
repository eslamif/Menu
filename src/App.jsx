import { useState } from "react"
import Title from "./Title"
import menu from './data'
import Menu from "./Menu"

function App() {
  const [menutItems, setMenuItems] = useState(menu)

  return (
    <main>
      <section className="menu">
        <Title text='our menu' />
        <Menu items={menutItems} />
      </section>
    </main>
  )
}

export default App

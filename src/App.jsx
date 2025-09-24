import { useState } from "react"
import Title from "./Title"
import menu from './data'
import Menu from "./Menu"
import MenuCategories from "./MenuCategories";

// Get unique menu categories
// const tempCategories = menu.map((item) => item.category);
// const tempSet = new Set(tempCategories);
// const categories = ['all', ...tempSet];
const categories = ['all', ...new Set(menu.map((item) => item.category))];

function App() {
  const [menutItems, setMenuItems] = useState(menu)
  const [menuCategories, setMenuCategories] = useState(categories)

  return (
    <main>
      <section className="menu">
        <Title text='our menu' />
        <MenuCategories categories={menuCategories} />
        <Menu items={menutItems} />
      </section>
    </main>
  )
}

export default App

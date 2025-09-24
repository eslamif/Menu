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
  const [menuItems, setMenuItems] = useState(menu)
  const [menuCategories, setMenuCategories] = useState(categories)

  const filterCategories = (category) => {
    if (category === 'all') {
      setMenuItems(menu);
      return;
    }

  const newMenuItems = menu.filter((item) => item.category === category);
  setMenuItems(newMenuItems);
}

  return (
    <main>
      <section className="menu">
        <Title text='our menu' />
        <MenuCategories categories={menuCategories} filterCategories={filterCategories} />
        <Menu items={menuItems} />
      </section>
    </main>
  )
}

export default App

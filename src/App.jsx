import React, { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import NavbarComponent from './components/NavbarComponent'
import Home from './pages/Home'
import CreateItem from './pages/CreateItem'
import About from './pages/About'
import NotFound from './pages/NotFound'

function App() {
  // 1. Состояние для списка элементов (тестовые данные)
  const [items, setItems] = useState([
    { id: 1, title: 'Ноябрь', description: 'Игровой ноябрь' },
    { id: 2, title: 'Тенефон', description: 'Samsung Galaxy' }
  ])

  // 2. Функция добавления нового элемента
  const handleAddItem = (newItem) => {
    const item = {
      id: Date.now(),
      ...newItem
    }
    setItems([...items, item])
  }

  return (
    <BrowserRouter>
      <NavbarComponent />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Home items={items} />} />
          <Route path="/create" element={<CreateItem onAddItem={handleAddItem} />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
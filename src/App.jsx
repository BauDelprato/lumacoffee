
import { Routes, Route } from "react-router-dom";

import './App.css'
import Menu from './pages/Menu'
import CategoryPage from "./pages/CategoryPage";
import ScrollToTop from "./components/layout/ScrollToTop";

function App() {
  return (
    <>
      <ScrollToTop/>
      
      <Routes>
        <Route path="/" element={<Menu/>}/>
        <Route path="/category/:categoryId" element={<CategoryPage/>}/>
      </Routes>
    </>
  )
}

export default App

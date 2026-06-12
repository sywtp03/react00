import './App.css'
import Layout from './components/Layout';
import About from './pages/About';
import Works from './pages/Works';
import Contact from './pages/Contact';
import Home from './pages/Home';
import { Routes, Route } from "react-router-dom";
// Routes 여러개 페이지를 담는 상자, Route 개별 페이지 설정
function App() {
  return (
    <Routes>
      <Route path='/' element={<Layout></Layout>}>
        {/* 안에 들어갈 페이지 내용*/}
        <Route index element={<Home></Home>}></Route>
        <Route path="about" element={<About></About>}></Route>
        <Route path="works" element={<Works></Works>}></Route>
        <Route path="contact" element={<Contact></Contact>}></Route>
      </Route>
    </Routes>
  )
}

export default App

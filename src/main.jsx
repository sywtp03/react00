import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
//앱의 시작점
//BrowserRouter로 App전체를 감싸야 앱 어디서든 라우터 기능 쓸 수 있음(Link, Routes)
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
)

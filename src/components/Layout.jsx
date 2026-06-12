import React from 'react'
import { Outlet, NavLink } from 'react-router-dom'

const Layout = () => {
  return (
    <div className='layout'>
      <nav className='nav'>
        <span className='nav-logo'>STUDIO</span>
        <div className="nav-menu">
          {/*NavLink는 현재 페이지일 때 active클래스가 자동으로 붙는다 a태그 대신 사용가능*/}
          <NavLink to="/">Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/works">Works</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </div>
      </nav>
      <main>
        {/*Outlet 현재 주소에 맞는 페이지가 끼워지는 자리*/}
        <Outlet></Outlet>
      </main>
      <footer>푸터</footer>
    </div>
  )
}

export default Layout
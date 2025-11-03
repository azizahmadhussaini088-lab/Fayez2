import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Header(){
  return (
    <header className="site-header">
      <div className="brand">Faiz Jan Gul</div>
      <nav className="nav">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/skills">Skills</NavLink>
        <NavLink to="/portfolio">Portfolio</NavLink>
        <NavLink to="/blog">Blog</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>
    </header>
  )
}

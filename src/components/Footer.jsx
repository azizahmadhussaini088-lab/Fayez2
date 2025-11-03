import React from 'react'

export default function Footer(){
  return (
    <footer className="site-footer">
      <div>© {new Date().getFullYear()} Faiz Jan Gul</div>
      <div className="muted">Built with React + simple CSS</div>
    </footer>
  )
}

import React from 'react'
import './Header.css'
import img from '../../img'
import HeaderSocials from './HeaderSocials'

const Header = () => (
  <header id="header">
    <div className="container header_container">
      <p className="hello">Hello I'm</p>
      <h1>Vincent Otis Kisia</h1>
      <p className="text-light">Software Engineer in Nairobi, Kenya</p>
      <div className="me">
        <img src={img('vincent-otis.webp')} width="620" height="692" alt="Vincent Otis Kisia, software engineer, in a navy suit and glasses" />
      </div>
      <HeaderSocials />
      <a href="#about" className="scroll_down">Scroll Down</a>
    </div>
  </header>
)

export default Header

import React from 'react'
import './Footer.css'
import HeaderSocials from '../header/HeaderSocials'

const Footer = () => (
  <footer>
    <a href="#header" className="footer_logo">Otis</a>
    <ul>
      <li><a href="#header">Home</a></li>
      <li><a href="#about">About</a></li>
      <li><a href="#experience">Skills</a></li>
      <li><a href="#services">Services</a></li>
      <li><a href="#portfolio">Projects</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
    <HeaderSocials className="footer_socials" />
    <small>&copy; Vincent Otis Kisia 2026. All rights reserved.</small>
  </footer>
)

export default Footer

import React from 'react'
import { FaSquareXTwitter } from "react-icons/fa6";
import { ImGithub } from "react-icons/im";
import { FaLinkedin } from "react-icons/fa";

const HeaderSocials = ({ className = 'header_socials' }) => (
  <div className={className}>
    <a href="https://github.com/otis-ke" aria-label="GitHub" rel="me"><ImGithub /></a>
    <a href="https://www.linkedin.com/in/vincent-otis-1315b0235" aria-label="LinkedIn" rel="me"><FaLinkedin /></a>
    <a href="https://twitter.com/otinaughty" aria-label="X" rel="me"><FaSquareXTwitter /></a>
  </div>
)

export default HeaderSocials

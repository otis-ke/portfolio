import React from 'react'
import './about.css'
import img from '../../img'
import { TbDeviceImac } from "react-icons/tb";
import { GiTrophy } from "react-icons/gi";
import { FaCode } from "react-icons/fa";

const About = () => (
  <section id="about">
    <p className="over">Allow Me To</p>
    <h2>Introduce Myself</h2>
    <div className="container about_container">
      <div className="about_me">
        <img src={img('about-otis.webp')} width="720" height="665" loading="lazy" alt="Black and white portrait of Vincent Otis Kisia" />
      </div>
      <div className="about_content">
        <div className="about_cards">
          <article><GiTrophy /><h3>Experience</h3><small>4+ years in tech</small></article>
          <article><TbDeviceImac /><h3>Projects</h3><small>20+ completed</small></article>
          <article><FaCode /><h3>Languages</h3><small>10+ programming languages</small></article>
        </div>
        <h3 className="who">Who is Vincent Otis Kisia?</h3>
        <p>
          Vincent Otis Kisia, known to most people as Otis, is a software engineer in Nairobi, Kenya. He has more
          than four years of experience building websites, web apps and mobile apps, and he
          runs <a href="https://otishub.online/">Otis Hub</a> and <a href="https://otistrade.online/">Otis Trade</a>.
        </p>
        <p>
          I studied software engineering at ALX and information technology at KCA University. Front-end work in
          React is what I enjoy most, and I am comfortable taking a project all the way to a live domain. I am
          open to full-stack roles, remote or on site, and to freelance projects.
        </p>
        <a href="#portfolio" className="btn btn-primary">See my projects</a>
      </div>
    </div>
  </section>
)

export default About

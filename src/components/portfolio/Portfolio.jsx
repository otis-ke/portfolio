import React from 'react'
import './Portfolio.css'
import img from '../../img'
import projects from './projects'

const Portfolio = () => (
  <section id="portfolio">
    <p className="over">My Recent Work</p>
    <h2>Projects</h2>
    <div className="container project_container">
      {projects.map(({ title, text, image, live, code }) => (
        <article className="project_item" key={title}>
          <img src={img(`${image}.webp`)} width="800" height="500" loading="lazy" alt={title} />
          <h3>{title}</h3>
          <p>{text}</p>
          <div className="cta">
            {live && <a className="btn btn-dark" href={live} target="_blank" rel="noopener noreferrer">Visit site</a>}
            {code && <a className="btn" href={code} target="_blank" rel="noopener noreferrer">GitHub</a>}
          </div>
        </article>
      ))}
    </div>
  </section>
)

export default Portfolio

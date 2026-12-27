import React from 'react'
import './Services.css'
import { GiBulletBill } from "react-icons/gi";

const services = [
  ['Web Development', ['Websites and online shops that work on any screen.', 'Front ends in React and Next.js.', 'Speed and SEO, so people can find you on Google.']],
  ['Mobile Development', ['Android and iPhone apps from one codebase with React Native.', 'Native Android apps in Kotlin.', 'Testing and fixing until it runs smoothly on real phones.']],
  ['Desktop App Development', ['Windows applications in VB.NET.', 'Databases that keep your records safe and easy to search.', 'Point of sale systems for shops.']],
]

const Services = () => (
  <section id="services">
    <p className="over">What I Offer</p>
    <h2>Services</h2>
    <div className="container services_container">
      {services.map(([title, points]) => (
        <article className="service" key={title}>
          <h3>{title}</h3>
          <ul>{points.map((p) => <li key={p}><GiBulletBill /><p>{p}</p></li>)}</ul>
        </article>
      ))}
    </div>
  </section>
)

export default Services

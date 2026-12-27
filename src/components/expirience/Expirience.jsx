import React from 'react'
import './Expirience.css'
import { FaHtml5, FaGitAlt, FaNode, FaPhp } from "react-icons/fa";
import { FaReact, FaJava } from "react-icons/fa6";
import { SiCss3, SiFlask, SiNginx, SiVisualstudio, SiC, SiNextdotjs, SiVite, SiPython, SiFirebase, SiExpo } from "react-icons/si";
import { TbBrandJavascript, TbBrandTypescript, TbBrandReactNative, TbFileTypeSql, TbBrandKotlin } from "react-icons/tb";
import { BiLogoTailwindCss } from "react-icons/bi";
import { IoLogoAndroid } from "react-icons/io";
import { PiFigmaLogo } from "react-icons/pi";

// The small line is a level, or a project where I use it.
const groups = [
  ['Frontend Development', [
    [FaHtml5, 'HTML', 'Expert'], [SiCss3, 'CSS', 'Expert'],
    [FaReact, 'React', 'Advanced'], [TbBrandJavascript, 'JavaScript', 'Intermediate'],
    [BiLogoTailwindCss, 'Tailwind CSS', 'Advanced'], [TbBrandTypescript, 'TypeScript', 'Intermediate'],
    [TbBrandReactNative, 'React Native', 'Intermediate'], [SiFlask, 'Flask', 'Intermediate'],
    [PiFigmaLogo, 'Figma', 'Intermediate'], [FaGitAlt, 'Git', 'Intermediate'],
    [SiNextdotjs, 'Next.js', 'Linkosi Clothing'], [SiVite, 'Vite', 'Otis Hub'],
  ]],
  ['Tech Stack', [
    [FaJava, 'Java', 'Intermediate'], [SiC, 'C', 'Intermediate'],
    [TbBrandKotlin, 'Kotlin', 'Intermediate'], [TbFileTypeSql, 'SQL', 'Intermediate'],
    [SiVisualstudio, 'VB.NET', 'Intermediate'], [IoLogoAndroid, 'Android Studio', 'Intermediate'],
    [FaNode, 'Node.js', 'Intermediate'], [FaPhp, 'PHP', 'Intermediate'],
    [SiNginx, 'Nginx', 'Intermediate'], [SiPython, 'Python', 'Otis Trade'],
    [SiFirebase, 'Firebase', 'Otis Hub'], [SiExpo, 'Expo', 'L&C phone app'],
  ]],
]

const Expirience = () => (
  <section id="experience">
    <p className="over">Get to know</p>
    <h2>My Skills</h2>
    <div className="container experience_container">
      {groups.map(([title, skills]) => (
        <div key={title}>
          <h3>{title}</h3>
          <ul>
            {skills.map(([Icon, name, note]) => (
              <li key={name}><Icon /><div><h4>{name}</h4><small>{note}</small></div></li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </section>
)

export default Expirience

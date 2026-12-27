import React, { useEffect, useRef, useState } from 'react';
import './Nav.css';
import { IoHomeOutline, IoBookOutline } from 'react-icons/io5';
import { LuUser2 } from 'react-icons/lu';
import { TbDeviceImac } from 'react-icons/tb';
import { TiMessages } from 'react-icons/ti';

const links = [
  { to: '#about', label: 'About', Icon: LuUser2 },
  { to: '#experience', label: 'Skills', Icon: IoBookOutline },
  { to: '#header', label: 'Home', Icon: IoHomeOutline },
  { to: '#portfolio', label: 'Projects', Icon: TbDeviceImac },
  { to: '#contact', label: 'Contact', Icon: TiMessages },
];
const pageOrder = ['#header', '#about', '#experience', '#portfolio', '#contact'];

const Nav = () => {
  const [activeNav, setActiveNav] = useState('#header');
  const nav = useRef(null);

  // Follow the section being read.
  useEffect(() => {
    let queued = false;
    const read = () => {
      queued = false;
      const line = window.innerHeight * 0.45;
      let now = pageOrder[0];
      pageOrder.forEach((id) => {
        if (document.querySelector(id).getBoundingClientRect().top <= line) now = id;
      });
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) now = '#contact';
      setActiveNav(now);
      const a = nav.current.querySelector(`[href="${now}"]`);
      nav.current.style.setProperty('--x', `${a.offsetLeft}px`);
    };
    const ask = () => {
      if (!queued) { queued = true; requestAnimationFrame(read); }
    };
    read();
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    return () => {
      window.removeEventListener('scroll', ask);
      window.removeEventListener('resize', ask);
    };
  }, []);

  return (
    <nav aria-label="Main" ref={nav}>
      <span className="pill" aria-hidden="true" />
      {links.map(({ to, label, Icon }) => (
        <a key={to} href={to} aria-label={label} aria-current={activeNav === to ? 'true' : undefined} className={activeNav === to ? 'active' : ''}>
          <Icon />
        </a>
      ))}
    </nav>
  );
};

export default Nav;

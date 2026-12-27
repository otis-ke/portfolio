import './Contact.css';
import { SiGmail } from 'react-icons/si';
import { BsWhatsapp } from 'react-icons/bs';
import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';

export const Contact = () => {
  const form = useRef();
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setSending(true);
    setStatus('Sending your message');

    emailjs
      .sendForm('service_sb3796l', 'template_nz38gpp', form.current, 'W2NPSifb7SQh5ndPj')
      .then(() => {
        setStatus('Message sent. I will reply by email.');
        form.current.reset();
      })
      .catch(() => setStatus('That did not send. Please use WhatsApp or email instead.'))
      .finally(() => setSending(false));
  };

  return (
    <section id="contact">
      <p className="over">Get in Touch</p>
      <h2>Contact Me</h2>
      <div className="container contact_container">
        <div className="contact_options">
          <article>
            <SiGmail />
            <h3>Email</h3>
            <p>vincentotiskisia@gmail.com</p>
            <a href="mailto:vincentotiskisia@gmail.com">Send a message</a>
          </article>
          <article>
            <BsWhatsapp />
            <h3>WhatsApp</h3>
            <a href="https://wa.me/254769212618">Send a WhatsApp message</a>
          </article>
        </div>
        <form ref={form} onSubmit={sendEmail}>
          <input type="text" name="name" autoComplete="name" placeholder="Full Name" aria-label="Full name" required />
          <input type="email" name="email" autoComplete="email" placeholder="Your Email" aria-label="Your email" required />
          <textarea name="message" rows="7" placeholder="Type your message" aria-label="Your message" required />
          <button type="submit" className="btn btn-primary" disabled={sending}>Send Message</button>
          <p className="status" role="status">{status}</p>
        </form>
      </div>
    </section>
  );
};

export default Contact;

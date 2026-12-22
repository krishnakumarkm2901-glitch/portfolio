import { useEffect, useState } from 'react'
import AOS from 'aos'
import Typed from 'typed.js'
import 'aos/dist/aos.css'

const navItems = [
  ['hero', 'bi-house', 'Home'], ['about', 'bi-person', 'About'],
  ['resume', 'bi-file-earmark-text', 'Resume'], ['contact', 'bi-envelope', 'Contact'],
]

const skills = [
  ['HTML & CSS', 90], ['React.js', 75], ['UI/UX Designing', 70], ['Python', 80], ['Python Flask', 70],
  ['MongoDB', 65], ['PostgreSQL', 65], ['Prompt Engineering', 85],
  ['AI-Assisted Full Stack Development', 75], ['Problem Solving & Logical Thinking', 80],
]

function Header({ open, setOpen }) {
  return <header id="header" className={`header dark-background d-flex flex-column${open ? ' header-show' : ''}`}>
    <i onClick={() => setOpen(!open)} className={`header-toggle d-xl-none bi ${open ? 'bi-x' : 'bi-list'}`} />
    <div className="profile-img"><img src="/assets/img/Professional pic Krishna.jpeg" alt="Krishna Kumar" className="img-fluid rounded-circle" /></div>
    <a href="#hero" className="logo d-flex align-items-center justify-content-center"><h1 className="sitename">Krishna Kumar.KM</h1></a>
    <div className="social-links text-center">
      <a href="https://github.com/krishnakumarkm2901-glitch"><i className="bi bi-github" /></a>
      <a href="https://x.com/Krishnakm2901?t=9RI93UWxJmsVL29RFnDNiw&s=09"><i className="bi bi-twitter-x" /></a>
      <a href="https://www.instagram.com/_pianist_krishna_29_?igsh=MWFpaXI1dGwzM3lsMg=="><i className="bi bi-instagram" /></a>
      <a href="https://www.linkedin.com/in/k-m-krishna-kumar"><i className="bi bi-linkedin" /></a>
    </div>
    <a href="/Krishna_Kumar_Resume_Placement_2026 NGI.pdf" download="Krishna_Kumar_Resume_Placement_2026 NGI.pdf" className="sidebar-resume-button">
      <i className="bi bi-file-earmark-arrow-down" />
      <span>Download Resume</span>
    </a>
    <nav id="navmenu" className="navmenu"><ul>
      {navItems.map(([id, icon, label], index) => <li key={id}><a href={`#${id}`} className={index === 0 ? 'active' : ''} onClick={() => setOpen(false)}><i className={`bi ${icon} navicon`} /> {label}</a></li>)}
      <li className="dropdown"><a href="#"><i className="bi bi-menu-button navicon" /> <span>Dropdown</span> <i className="bi bi-chevron-down toggle-dropdown" /></a></li>
    </ul></nav>
  </header>
}

function Title({ title, children }) {
  return <div className="container section-title" data-aos="fade-up"><h2>{title}</h2>{children}</div>
}

function Hero() {
  return <section id="hero" className="hero section dark-background">
    <img src="/assets/img/Professional pic Krishna.jpeg" alt="Krishna Kumar" data-aos="fade-in" />
    <div className="container" data-aos="fade-up" data-aos-delay="100"><h2>Krishna Kumar.KM</h2><p>I'm <span className="typed" data-typed-items="Software Developer,Full Stack Developer,React.js Developer,Python Flask Developer,UI/UX Designer" /></p></div>
  </section>
}

function About() {
  return <section id="about" className="about section">
    <Title title="About"><p>I’m Krishna Kumar KM, a dedicated Computer Science Engineering student at Nehru Institute of Technology with a strong interest in web development, UI/UX design, and AI-assisted full-stack development. I build clean, responsive, and user-friendly applications using React.js, Python Flask, MongoDB, PostgreSQL, HTML, and CSS. Through academic projects and a four-month full-stack development internship, I have gained practical experience creating real-world software solutions. I am seeking an opportunity as a Software Developer where I can strengthen my technical skills, contribute to meaningful projects, and grow with the organization.</p></Title>
    <div className="container" data-aos="fade-up" data-aos-delay="100"><div className="row gy-4 justify-content-center">
      <div className="col-lg-4 col-md-6 col-12"><div className="about-image-wrap"><img src="/assets/img/Professional pic Krishna.jpeg" className="img-fluid about-profile-image" alt="Krishna Kumar portrait" /></div></div>
      <div className="col-lg-8 col-md-12 col-12 content"><h2>Full Stack Developer &amp; UI/UX Designer.</h2>
        <p className="fst-italic py-3">I enjoy turning ideas into practical applications that combine thoughtful interfaces with reliable backend functionality. My experience includes React.js frontends, Python Flask APIs, MongoDB and PostgreSQL databases, deployment with Vercel and Render, and AI-assisted development. I also work with Figma, wireframing, prototyping, GitHub, and prompt engineering, supported by strong problem-solving, logical thinking, teamwork, and communication skills.</p>
        <div className="row"><Details items={['Birthday:|29/01/2006', 'Phone:|+91 8807436007', 'City:|Idukki, Kerala']} /><Details items={['Degree:|BE Computer Science and Engineering', 'CGPA:|8.21', 'Email:|krishnakumarkm2901@gmail.com']} /></div>
      </div>
    </div></div>
  </section>
}

function Details({ items }) {
  return <div className="col-lg-6 col-md-6 col-12"><ul>{items.map((item) => { const [label, value] = item.split('|'); return <li key={label}><i className="bi bi-chevron-right" /> <strong>{label}</strong> <span>{value}</span></li> })}</ul></div>
}

function Skills() {
  return <section id="skills" className="skills section light-background">
    <Title title="Skills"><p>My technical foundation covers responsive frontend development, Python Flask backends, databases, UI/UX design, AI-assisted development, deployment, and collaborative development tools.</p></Title>
    <div className="container" data-aos="fade-up" data-aos-delay="100"><div className="row skills-content skills-animation">
      {[skills.slice(0, 5), skills.slice(5)].map((group, i) => <div className="col-lg-6" key={i}>{group.map(([name, value]) => <div className="progress" key={name}>
        <span className="skill"><span>{name}</span> <i className="val">{value}%</i></span><div className="progress-bar-wrap"><div className="progress-bar" role="progressbar" aria-valuenow={value} aria-valuemin="0" aria-valuemax="100" /></div>
      </div>)}</div>)}
    </div></div>
  </section>
}

const technicalSkills = ['Programming Languages: Python', 'Web Frameworks: HTML, CSS, React.js', 'Backend Frameworks: Python Flask', 'UI/UX Design: Figma, Wireframing, Prototyping, User Interface Design', 'Database Management: MongoDB, PostgreSQL', 'AI & Generative AI: AI-Assisted Full Stack Development', 'Additional Knowledge: Prompt Engineering', 'Tools & Environments: Visual Studio Code, Jupyter Notebook, GitHub, MS Word, Pg-Admin, Figma, Render', 'Soft Skills: Problem-Solving, Logical Thinking, Quick Learning, Team Collaboration, Communication']

const projects = [
  [
    'NIT Campus Coder (Full Stack Web Application)',
    [
      'Developed a coding platform where students can practice programming and participate in coding contests.',
      'Added an online code editor, code execution, MCQ tests, and leaderboards.',
      'Created admin features to manage contests, questions, students, and performance reports.',
      'Technologies: React.js, Python Flask, MongoDB Atlas, Piston API',
    ],
  ],
  ['Placement Tracker', 'Full Stack Web Application — Student and admin dashboards with coding-platform integration. React.js, Python Flask, MongoDB, GitHub, Vercel, Render.'],
  ['Menu Management System', 'Responsive CRUD web application for adding, viewing, editing, and deleting menu items using HTML, CSS, JavaScript, and GitHub.'],
  ['ATM Management System', 'Console-based Python OOP application with balance checking, deposit, and withdrawal features.'],
  ['Student Management System', 'Python OOP system with Admin and Staff login, CRUD operations, and JSON storage.'],
  ['Order Management System', 'Menu-driven Python OOP application with CRUD operations and JSON-based order storage.'],
]

function Resume() {
  return <section id="resume" className="resume section">
    <Title title="Resume"><p>Passionate and dedicated Computer Science Engineering student interested in web development, UI/UX design, and AI-assisted full-stack development. Experienced with React.js, Python Flask, MongoDB, PostgreSQL, Figma, and modern deployment tools, and seeking an opportunity as a Software Developer.</p></Title>
    <div className="container"><div className="row"><div className="col-lg-6" data-aos="fade-up" data-aos-delay="100">
      <h3 className="resume-title">Summary</h3><div className="resume-item pb-0"><h4>Krishna Kumar KM</h4><ul><li>📍Pampadumpara, Idukki, Kerala - 685553</li><li>📞+91 8807436007</li><li>📧krishnakumarkm2901@gmail.com</li><li>🔗github.com/krishnakumarkm2901-glitch</li><li>🔗linkedin.com/in/k-m-krishna-kumar</li></ul></div>
      <h3 className="resume-title">Education</h3><div className="resume-item"><h4>BE Computer Science and Engineering</h4><h5>2023 – 2027 | CGPA: 8.21</h5><p><em>Nehru Institute of Technology</em></p></div>
      <div className="resume-item"><h4>12th Standard — State Board of Tamil Nadu</h4><h5>2022 – 2023 | 80.3%</h5><p><em>Velammal Matriculation Higher Secondary School</em></p></div><div className="resume-item"><h4>10th Standard — State Board of Tamil Nadu</h4><h5>2020 – 2021 | Pass</h5><p><em>Velammal Matriculation Higher Secondary School</em></p></div>
    </div><div className="col-lg-6" data-aos="fade-up" data-aos-delay="200"><h3 className="resume-title">Technical Skills</h3><div className="resume-item"><ul>{technicalSkills.map((skill) => <li key={skill}>{skill}</li>)}</ul></div><h3 className="resume-title">Internship</h3><div className="resume-item"><h4>Full Stack Development Intern</h4><h5>4 Months</h5><p><em>Code Core Global HiTech Solution, Coimbatore</em></p></div></div>
      <div className="col-lg-6"><h3 className="resume-title">Projects</h3>{projects.map(([name, description]) => <div className="resume-item" key={name}><h4>{name}</h4>{Array.isArray(description) ? <ul>{description.map((item) => <li key={item}>{item}</li>)}</ul> : <p>{description}</p>}</div>)}</div>
      <div className="col-lg-6"><h3 className="resume-title">Workshops &amp; Certifications</h3><div className="resume-item"><h4>Workshops</h4><ul><li>Green Skills and Python — Nehru Institute of Technology, 2024</li><li>One-Day Hands-on Workshop on Full Stack Development — Nehru Institute of Technology, 2025</li></ul></div><div className="resume-item"><h4>Certifications</h4><ul><li>Python for Data Science, AI &amp; Development — IBM (Coursera), 2024</li><li>Machine Learning — Coursera, 2024</li><li>AI Foundations Associate — Oracle University, 2025</li></ul></div></div>
    </div></div>
  </section>
}

function Contact() {
  return <section id="contact" className="contact section">
    <Title title="Contact"><p>Let’s connect and build something meaningful.<br />Your ideas matter, and I’m here to bring them to life.<br />Reach out anytime — I’d love to collaborate.</p></Title>
    <div className="container" data-aos="fade-up" data-aos-delay="100"><div className="row gy-4 justify-content-center"><div className="col-lg-5 col-md-6 col-12"><div className="info-wrap">
      <Info icon="bi-geo-alt" title="Address" href="https://www.google.com/maps/search/?api=1&query=119%2F15%2C+Murugan+Illam%2C+Pudhukadu+Bagam%2C+Pampadumpara%2C+Idukki%2C+Kerala" external>119/15, Murugan Illam, Pudhukadu Bagam, Pampadumpara, Idukki, Kerala.</Info><Info icon="bi-telephone" title="Call Us" href="tel:+918807436007">+91 8807436007</Info><Info icon="bi-envelope" title="Email Us" href="mailto:krishnakumarkm2901@gmail.com">krishnakumarkm2901@gmail.com</Info>
    </div></div><div className="col-lg-10"><div className="map-responsive"><iframe title="Pampadumpara map" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5907.822602230353!2d77.1535056679823!3d9.79760473938761!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b07a851d97ba561%3A0xf5df7574d3caa9e9!2sPampadumpara%2C%20Kerala%20685553!5e0!3m2!1sen!2sin!4v1763270420213!5m2!1sen!2sin" width="100%" height="450" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div></div></div></div>
  </section>
}

function Info({ icon, title, href, external, children }) {
  return <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined} className="info-item d-flex" data-aos="fade-up"><i className={`bi ${icon} flex-shrink-0`} /><div><h3>{title}</h3><p>{children}</p></div></a>
}

export default function App() {
  const [headerOpen, setHeaderOpen] = useState(false)
  const [showTop, setShowTop] = useState(false)
  useEffect(() => {
    AOS.init({ duration: 600, easing: 'ease-in-out', once: true, mirror: false })
    const typedNode = document.querySelector('.typed')
    const typed = new Typed(typedNode, { strings: typedNode.dataset.typedItems.split(','), loop: true, typeSpeed: 100, backSpeed: 50, backDelay: 2000 })
    document.querySelectorAll('.progress-bar').forEach((bar) => { bar.style.width = `${bar.getAttribute('aria-valuenow')}%` })
    const onScroll = () => {
      setShowTop(window.scrollY > 100)
      document.querySelectorAll('.navmenu a').forEach((link) => { if (link.hash) { const section = document.querySelector(link.hash); link.classList.toggle('active', Boolean(section && window.scrollY + 200 >= section.offsetTop && window.scrollY + 200 <= section.offsetTop + section.offsetHeight)) } })
    }
    document.addEventListener('scroll', onScroll, { passive: true }); onScroll()
    return () => { document.removeEventListener('scroll', onScroll); typed?.destroy() }
  }, [])
  return <><Header open={headerOpen} setOpen={setHeaderOpen} /><main className="main"><Hero /><About /><Skills /><Resume /><Contact /></main><a href="#hero" id="scroll-top" className={`scroll-top d-flex align-items-center justify-content-center${showTop ? ' active' : ''}`}><i className="bi bi-arrow-up-short" /></a></>
}

import { useEffect, useState } from 'react'
import AOS from 'aos'
import Typed from 'typed.js'
import 'aos/dist/aos.css'

const navItems = [
  ['hero', 'bi-house', 'Home'], ['about', 'bi-person', 'About'],
  ['resume', 'bi-file-earmark-text', 'Resume'], ['contact', 'bi-envelope', 'Contact'],
]

const skills = [
  ['HTML', 100], ['CSS', 90], ['UIUX Designing', 70], ['App Development', 65], ['Mongodb', 45],
  ['Python problem solving and Logical Thinking', 80], ['C problem solving and Logical Thinking', 75],
  ['Prompt Engineering', 85], ['Java-Script', 55], ['PostgreSQL', 65],
]

function Header({ open, setOpen }) {
  return <header id="header" className={`header dark-background d-flex flex-column${open ? ' header-show' : ''}`}>
    <i onClick={() => setOpen(!open)} className={`header-toggle d-xl-none bi ${open ? 'bi-x' : 'bi-list'}`} />
    <div className="profile-img"><img src="/assets/img/krishna pic onam.jpg" alt="" className="img-fluid rounded-circle" /></div>
    <a href="#hero" className="logo d-flex align-items-center justify-content-center"><h1 className="sitename">Krishna Kumar.KM</h1></a>
    <div className="social-links text-center">
      <a href="https://x.com/Krishnakm2901?t=9RI93UWxJmsVL29RFnDNiw&s=09"><i className="bi bi-twitter-x" /></a>
      <a href="https://www.instagram.com/_pianist_krishna_29_?igsh=MWFpaXI1dGwzM3lsMg=="><i className="bi bi-instagram" /></a>
      <a href="https://www.linkedin.com/in/k-m-krishna-kumar"><i className="bi bi-linkedin" /></a>
    </div>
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
    <img src="/assets/img/krishna pic onam.jpg" alt="" data-aos="fade-in" />
    <div className="container" data-aos="fade-up" data-aos-delay="100"><h2>Krishna Kumar.KM</h2><p>I'm <span className="typed" data-typed-items="Frontend Developer,Full Stack Developer,Python Programmer,UIUX Designer,Prompt Engineer" /></p></div>
  </section>
}

function About() {
  return <section id="about" className="about section">
    <Title title="About"><p>I’m Krishna Kumar KM, a passionate frontend developer and pre-final year Computer Science student at Nehru Institute of Technology, with a strong interest in web development, UI/UX design, and modern technologies. I specialize in creating responsive, user-friendly, and visually appealing web interfaces using HTML, CSS, and JavaScript, and have hands-on experience with tools like Figma, PostgreSQL, and prompt engineering. I enjoy transforming creative ideas into clean, functional designs that focus on simplicity, clarity, and purpose. Constantly learning and exploring new tools, I am currently expanding my skills in Python and full-stack development, with the goal of contributing to impactful real-world projects while growing as a developer.</p></Title>
    <div className="container" data-aos="fade-up" data-aos-delay="100"><div className="row gy-4 justify-content-center">
      <div className="col-lg-4 col-md-6 col-12"><div className="about-image-wrap"><img src="/assets/img/kmk pro.jpeg" className="img-fluid about-profile-image" alt="Krishna Kumar portrait" /></div></div>
      <div className="col-lg-8 col-md-12 col-12 content"><h2>Frontend Developer &amp; Python Programmer.</h2>
        <p className="fst-italic py-3">A passionate frontend developer and Python programmer who loves building responsive, user-friendly web applications. I enjoy blending creative design with clean, efficient code to create smooth and engaging user experiences. My core skills include HTML, CSS, JavaScript, Python, Figma, PostgreSQL, and prompt engineering. My focus areas include frontend development and Python programming, through which I’m learning to design responsive web interfaces, develop efficient code, and solve real-world problems using technology. I also have strong problem-solving skills and a keen interest in predictive analysis, helping me create smarter and more effective solutions. Always eager to learn and grow, I focus on developing solutions that are both functional and visually appealing.</p>
        <div className="row"><Details items={['Birthday:|29/01/2006', 'Phone:|8807436007', 'City:|Idukki,Kerala']} /><Details items={['Age:|20', 'Degree:|BE.CSE', 'Email:|krishnakumakm2901@gmail.com']} /></div>
      </div>
    </div></div>
  </section>
}

function Details({ items }) {
  return <div className="col-lg-6 col-md-6 col-12"><ul>{items.map((item) => { const [label, value] = item.split('|'); return <li key={label}><i className="bi bi-chevron-right" /> <strong>{label}</strong> <span>{value}</span></li> })}</ul></div>
}

function Skills() {
  return <section id="skills" className="skills section light-background">
    <Title title="Skills"><p>Skills are the abilities and expertise that help me build projects, solve problems, and work efficiently with tools and technologies like Frontend Development and Python.</p></Title>
    <div className="container" data-aos="fade-up" data-aos-delay="100"><div className="row skills-content skills-animation">
      {[skills.slice(0, 5), skills.slice(5)].map((group, i) => <div className="col-lg-6" key={i}>{group.map(([name, value]) => <div className="progress" key={name}>
        <span className="skill"><span>{name}</span> <i className="val">{value}%</i></span><div className="progress-bar-wrap"><div className="progress-bar" role="progressbar" aria-valuenow={value} aria-valuemin="0" aria-valuemax="100" /></div>
      </div>)}</div>)}
    </div></div>
  </section>
}

const technicalSkills = ['Programming Languages: C, Python', 'Web Frameworks: HTML, CSS,JavaScript', 'UI/UX Design: Figma, Wireframing, Prototyping, User Interface Design', 'Database Management: MongoDB, PostgreSQL', 'Additional Knowledge: Prompt Engineering', 'Tools & Environments: Visual Studio Code, Jupyter Notebook, GitHub, MS Word, Pg-Admin, Figma', 'Soft Skills: Problem-Solving, Logical Thinking, Quick Learning, Team Collaboration, Communication']

function Resume() {
  return <section id="resume" className="resume section">
    <Title title="Resume"><p>Passionate and detail-oriented Computer Science Engineering student with a strong foundation in web development and programming. Proficient in HTML, CSS, and JavaScript, and currently exploring Python and Full Stack Development. Adept at creating responsive, user-friendly websites with clean UI/UX designs. Seeking opportunities to apply technical skills, learn new technologies, and contribute to impactful development projects.</p><p><a href="/resume.pdf" download className="btn btn-primary">Download Resume</a></p></Title>
    <div className="container"><div className="row"><div className="col-lg-6" data-aos="fade-up" data-aos-delay="100">
      <h3 className="resume-title">Sumary</h3><div className="resume-item pb-0"><h4>Krishna Kumar.KM</h4><ul><li>📍Idukki,Kerala</li><li>📞+91 88074 36007</li><li>📧krishnakumarkm2901@gmail.com</li><li>🔗linkedin.com/in/k-m-krishna-kumar</li></ul></div>
      <h3 className="resume-title">Education</h3><div className="resume-item"><h4>Higher Secondary Education &amp; (12th Standard)</h4><h5>2022-2023[Percentage:80.3%]</h5><p><em>Velammal Matriculation Higher Secondary School, Theni, Tamil Nadu</em></p><p>Completed Higher Secondary Education at Velammal Matriculation Higher Secondary School, Theni, Tamil Nadu, with strong academic performance and an early interest in computer science and technology.</p></div>
      <div className="resume-item"><h4>Bachelor of Engineering &amp; Computer Science and Engineering</h4><h5>2023 – 2027[CGPA-8.18]</h5><p><em>Nehru Institute of Technology, Coimbatore, Tamil Nadu</em></p><p>Coursework: Web Technologies, Software Engineering, Python Programming</p></div>
    </div><div className="col-lg-6" data-aos="fade-up" data-aos-delay="200"><h3 className="resume-title">Technical Skills</h3><div className="resume-item"><ul>{technicalSkills.map((skill) => <li key={skill}>{skill}</li>)}</ul></div></div></div></div>
  </section>
}

function Contact() {
  return <section id="contact" className="contact section">
    <Title title="Contact"><p>Let’s connect and build something meaningful.<br />Your ideas matter, and I’m here to bring them to life.<br />Reach out anytime — I’d love to collaborate.</p></Title>
    <div className="container" data-aos="fade-up" data-aos-delay="100"><div className="row gy-4 justify-content-center"><div className="col-lg-5 col-md-6 col-12"><div className="info-wrap">
      <Info icon="bi-geo-alt" title="Address">119/15, Murugan Illam, Pudhukadu Bagam, Pampadumpara, Idukki, Kerala.</Info><Info icon="bi-telephone" title="Call Us">+91 8807436007</Info><Info icon="bi-envelope" title="Email Us">krishnakumarkm2901@gmail.com</Info>
    </div></div><div className="col-lg-10"><div className="map-responsive"><iframe title="Pampadumpara map" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5907.822602230353!2d77.1535056679823!3d9.79760473938761!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b07a851d97ba561%3A0xf5df7574d3caa9e9!2sPampadumpara%2C%20Kerala%20685553!5e0!3m2!1sen!2sin!4v1763270420213!5m2!1sen!2sin" width="100%" height="450" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div></div></div></div>
  </section>
}

function Info({ icon, title, children }) { return <div className="info-item d-flex" data-aos="fade-up"><i className={`bi ${icon} flex-shrink-0`} /><div><h3>{title}</h3><p>{children}</p></div></div> }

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
  return <><Header open={headerOpen} setOpen={setHeaderOpen} /><main className="main"><Hero /><About /><Skills /><Resume /><Contact /></main><footer id="footer" className="footer position-relative light-background"><div className="container"><div className="copyright text-center"><p>© <span>Copyright</span> <strong className="px-1 sitename">Krishna_Portfolio</strong> <span>All Rights Reserved</span></p></div></div></footer><a href="#hero" id="scroll-top" className={`scroll-top d-flex align-items-center justify-content-center${showTop ? ' active' : ''}`}><i className="bi bi-arrow-up-short" /></a></>
}

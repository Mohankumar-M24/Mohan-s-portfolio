import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import {
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiExpress,
  SiJavascript,
  SiTailwindcss,
  SiRedux,
  SiHtml5,
} from "react-icons/si";

export default function Portfolio() {
  return (
    <div className="font-sans bg-white text-gray-900 scroll-smooth">
      {/* Navbar */}
      <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center fixed w-full z-10 shadow-md">
        <h1 className="text-xl font-bold">Mohan Kumar</h1>
        <ul className="flex space-x-6 text-sm">
          {["Home", "About", "Skills", "Projects", "Contact"].map((section) => (
            <li key={section}>
              <a href={`#${section.toLowerCase()}`} className="hover:text-blue-400 transition">
                {section}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Hero */}
      <section
        id="home"
        className="min-h-screen flex flex-col justify-center items-center text-center bg-blue-50 pt-24 px-4"
      >
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">I'm Mohankumar</h2>
        <p className="text-xl md:text-2xl text-blue-600 mb-6">Full-Stack MERN Developer</p>
        <div className="flex flex-wrap justify-center gap-4 mb-6">
          <a
            href="/Mohan_Resume.pdf"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 shadow transition"
          >
            Download Resume
          </a>
          <a
            href="#contact"
            className="border border-blue-600 text-blue-600 px-6 py-2 rounded-lg hover:bg-blue-50 transition"
          >
            Contact Me
          </a>
        </div>

        {/* Social Icons */}
        <div className="flex justify-center gap-6 mt-6">
          <a
            href="https://github.com/Mohankumar-M24"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-gray-600 hover:text-black text-2xl transition-transform transform hover:scale-110"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com/in/mohan-kumar-8b9026194"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-gray-600 hover:text-[#0A66C2] text-2xl transition-transform transform hover:scale-110"
          >
            <FaLinkedin />
          </a>

          <a
            href="mailto:1726k0146@gmail.com"
            aria-label="Email"
            className="text-gray-600 hover:text-red-500 text-2xl transition-transform transform hover:scale-110"
          >
            <FaEnvelope />
          </a>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="max-w-6xl mx-auto py-20 px-6 flex flex-col-reverse md:flex-row items-center justify-between gap-10"
      >
        <div className="md:w-1/2 text-center md:text-left">
          <h3 className="text-3xl font-bold mb-4">
            About <span className="text-blue-600">Me</span>
          </h3>
          <p className="mb-4 text-gray-700">
            I'm a passionate Full Stack JavaScript developer with a solid foundation in the MERN stack. I build scalable, responsive, and real-world applications.
          </p>
          <p className="mb-4 text-gray-700">
            I love transforming problems into clean UIs and efficient backends. I specialize in secure APIs, state management, and smooth UX.
          </p>
          <ul className="grid grid-cols-2 gap-2 text-sm text-gray-600 mb-4">
            <li>✓ MERN Stack</li>
            <li>✓ RESTful APIs</li>
            <li>✓ State Management</li>
            <li>✓ Authentication</li>
            <li>✓ Database Design</li>
            <li>✓ Responsive Design</li>
          </ul>
          <div className="mt-4 flex flex-wrap gap-3 justify-center md:justify-start">
            {["React.js", "Node.js", "Express.js", "MongoDB", "JavaScript", "Tailwind CSS"].map((skill) => (
              <span
                key={skill}
                className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="md:w-1/2 flex justify-center">
          <img
            src="/images/about.png"
            alt="About me"
            className="w-80 h-auto rounded-lg shadow-md"
          />
        </div>
      </section>

      {/* Skills */}
      <section className="max-w-6xl mx-auto my-12 px-4">
        <h3 className="text-3xl font-bold text-center mb-12">
          My <span className="text-blue-600">Skills</span>
        </h3>
        <p className="text-center text-gray-600 mb-6">
          Here are the technologies I work with to build amazing web applications.
        </p>

        <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-6">
          {[
            { name: "React", level: "90%", icon: <SiReact className="text-blue-500" /> },
            { name: "Node.js", level: "85%", icon: <SiNodedotjs className="text-green-600" /> },
            { name: "MongoDB", level: "80%", icon: <SiMongodb className="text-green-500" /> },
            { name: "Express", level: "85%", icon: <SiExpress className="text-gray-700" /> },
            { name: "JavaScript", level: "90%", icon: <SiJavascript className="text-yellow-400" /> },
            { name: "Tailwind CSS", level: "95%", icon: <SiTailwindcss className="text-cyan-500" /> },
            { name: "Redux", level: "75%", icon: <SiRedux className="text-purple-500" /> },
            { name: "HTML5/CSS3", level: "95%", icon: <SiHtml5 className="text-orange-600" /> },
          ].map((skill, index) => (
            <div key={index} className="bg-white p-4 shadow-md rounded text-center">
              <div className="text-4xl mb-2 flex justify-center">{skill.icon}</div>
              <p className="font-semibold">{skill.name}</p>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div
                  className="bg-blue-600 h-2 rounded-full"
                  style={{ width: skill.level }}
                ></div>
              </div>
              <p className="text-sm text-gray-600 mt-1">{skill.level}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="bg-gray-50 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12">
            My <span className="text-blue-600">Projects</span>
          </h3>

          <div className="grid md:grid-cols-3 gap-8">
  {[
    {
      name: "Invoice Builder",
      image: "/images/invoice-builder.png",
      tech: "React JS",
      desc: "A responsive invoice generator with line items, auto-calculations, and PDF export.",
      frontend: "https://github.com/Mohankumar-M24/invoice-builder-react--p1.git",
      backend: "https://github.com/Mohankumar-M24/invoice-builder-react--p1.git",
      live: "https://gleeful-pika-7de981.netlify.app/",
    },
    {
      name: "E-Commerce Website",
      image: "/images/ecommerce.png",
      tech: "MERN Stack",
      desc: "Full-stack e-commerce site with auth, cart, orders, and Razorpay integration.",
      frontend: "https://github.com/Mohankumar-M24/my-react-app-updated",
      backend: "https://github.com/Mohankumar-M24/Backend-new",
      live: "https://darling-crepe-d0d438.netlify.app/",
    },
    {
      name: "Movie Review App",
      image: "/images/movie-review.png",
      tech: "React JS",
      desc: "Search and rate movies with a clean UI and star-based reviews.",
      frontend: "https://github.com/Mohankumar-M24/Movie-Review-with-star",
      backend: "https://github.com/Mohankumar-M24/Movie-Review-with-star",
      live: "https://sensational-donut-2aa377.netlify.app/",
    },
  ].map((proj, idx) => (
    <div key={idx} className="bg-white rounded-lg shadow hover:shadow-xl transition overflow-hidden">
      <img src={proj.image} alt={proj.name} className="w-full h-48 object-cover" />
      <div className="p-6">
        <h4 className="text-lg font-semibold mb-2">{proj.name}</h4>
        <p className="text-sm text-gray-700 mb-4">{proj.desc}</p>
        <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">{proj.tech}</span>

        {/* Action Buttons */}
        <div className="mt-4 space-y-2">
          <a
            href={proj.frontend}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full text-center bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition"
          >
            <i className="fab fa-github mr-2"></i>Frontend Code
          </a>
          <a
            href={proj.backend}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full text-center bg-gray-800 hover:bg-gray-900 text-white px-4 py-2 rounded transition"
          >
            <i className="fab fa-github mr-2"></i>Backend Code
          </a>
          <a
            href={proj.live}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full text-center border border-blue-600 text-blue-600 px-4 py-2 rounded hover:bg-blue-50 transition"
          >
            <i className="fas fa-external-link-alt mr-2"></i>Live Demo
          </a>
        </div>
      </div>
    </div>
  ))}
</div>

        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-gray-100 py-16 px-6 text-center">
        <h3 className="text-3xl font-bold mb-4">
          Get In <span className="text-blue-600">Touch</span>
        </h3>
        <p className="mb-8 text-gray-600">
          Feel free to reach out for collaborations or just a friendly hello 👋
        </p>
        <div className="flex flex-col md:flex-row md:justify-center md:items-center gap-8 max-w-3xl mx-auto">
          <div className="text-left text-sm space-y-2">
            <p className="flex items-center gap-2">
              <FaMapMarkerAlt className="text-blue-600" /> Coimbatore, India
            </p>
            <p className="flex items-center gap-2">
              <FaEnvelope className="text-blue-600" />{" "}
              <a href="mailto:1726k0146@gmail.com">1726k0146@gmail.com</a>
            </p>
          </div>
          <form className="bg-white p-6 rounded-lg shadow-md w-full md:w-1/2">
            <input type="text" placeholder="Your Name" className="w-full mb-4 p-2 border rounded" />
            <input type="email" placeholder="Your Email" className="w-full mb-4 p-2 border rounded" />
            <textarea rows="4" placeholder="Your Message" className="w-full mb-4 p-2 border rounded" />
            <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full">
              Send Message
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

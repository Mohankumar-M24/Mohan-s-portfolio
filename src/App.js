import React from "react";
import invoiceImg from "./assets/invoice-builder.png.jpg";
import ecommerceImg from "./assets/ecommerce.png.jpg";
import movieImg from "./assets/movie-review.png.jpg";

const projects = [
  {
    title: "Invoice Builder",
    description:
      "A responsive invoice generator using React JS. Users can create, manage, and export invoices as PDF. Includes auto-calculated tax & totals.",
    image: invoiceImg,
    githubFrontend: "https://github.com/yourusername/invoice-builder-frontend",
    githubBackend: "https://github.com/yourusername/invoice-builder-backend",
    liveDemo: "https://invoice-builder-demo.netlify.app",
  },
  {
    title: "E-Commerce Website",
    description:
      "A full-featured MERN stack e-commerce app with authentication, cart, product listings, orders, seller dashboard & Razorpay integration.",
    image: ecommerceImg,
    githubFrontend: "https://github.com/yourusername/ecommerce-frontend",
    githubBackend: "https://github.com/yourusername/ecommerce-backend",
    liveDemo: "https://ecommerce-app-demo.netlify.app",
  },
  {
    title: "Movie Review App",
    description:
      "Search and review movies with star ratings using React JS + TMDB API. Clean UI and simple rating system for interaction.",
    image: movieImg,
    githubFrontend: "https://github.com/yourusername/movie-review-frontend",
    githubBackend: "https://github.com/yourusername/movie-review-backend",
    liveDemo: "https://movie-review-demo.netlify.app",
  },
];

function App() {
  return (
    <div className="min-h-screen bg-[#f9fafb] text-gray-800 px-4 py-10 font-sans">
      <header className="text-center mb-16">
        <h1 className="text-4xl font-extrabold mb-2 text-[#FF5733]">Hi, I'm Mohan</h1>
        <h2 className="text-xl font-semibold text-gray-600">
          Full-Stack MERN Developer passionate about building web apps
        </h2>
      </header>

      <section className="max-w-6xl mx-auto">
        <h3 className="text-2xl font-bold mb-6 text-gray-700 border-b pb-2">Projects</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-lg overflow-hidden border hover:shadow-xl transition"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h4 className="text-lg font-semibold mb-2 text-[#111827]">
                  {project.title}
                </h4>
                <p className="text-sm text-gray-600 mb-4">{project.description}</p>
                <div className="flex gap-3 flex-wrap">
                  <a
                    href={project.githubFrontend}
                    target="_blank"
                    rel="noreferrer"
                    className="text-white bg-[#3B82F6] hover:bg-blue-700 px-3 py-1 rounded text-sm"
                  >
                    Frontend
                  </a>
                  <a
                    href={project.githubBackend}
                    target="_blank"
                    rel="noreferrer"
                    className="text-white bg-[#10B981] hover:bg-green-700 px-3 py-1 rounded text-sm"
                  >
                    Backend
                  </a>
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noreferrer"
                    className="text-white bg-[#F59E0B] hover:bg-yellow-600 px-3 py-1 rounded text-sm"
                  >
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;

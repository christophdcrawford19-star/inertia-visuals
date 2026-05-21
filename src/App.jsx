import photo1 from "./images/photo1.jpg"
import photo2 from "./images/photo2.jpg"
import photo3 from "./images/photo3.jpg"
import photo4 from "./images/photo4.jpg"
import photo5 from "./images/photo5.jpg"
import photo6 from "./images/photo6.jpg"
import photo7 from "./images/photo7.jpg"
import photo8 from "./images/photo8.jpg"
import photo9 from "./images/photo9.jpg"

import { useState } from "react"

function App() {
  const [selectedImage, setSelectedImage] = useState(null)

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-white/10 blur-3xl rounded-full pointer-events-none"></div>

      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-8 py-6 border-b border-white/10 backdrop-blur-md bg-black/50">
        <h1 className="text-2xl font-bold tracking-wide">inertia visuals</h1>

        <div className="flex gap-6 text-sm">
          <a href="#home">Home</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#services">Services</a>
          <a href="#packages">Packages</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <section
        id="home"
        className="flex flex-col items-center justify-center text-center px-6 pt-48 pb-32"
      >
        <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold max-w-5xl leading-tight">
          Inertia: Capturing motion, Framing Emotion.
        </h2>

        <p className="mt-6 text-gray-400 max-w-2xl text-lg">
          Photography for events, portraits, nightlife, and creative visuals.
        </p>

        <a
          href="#portfolio"
          className="mt-10 bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-gray-200 transition"
        >
          View Portfolio
        </a>
      </section>

      {/* Gallery */}
      {/* Gallery */}
<section id="portfolio" className="px-8 py-32">
  <h3 className="text-3xl font-bold mb-16">
    Featured Work
  </h3>

  <div className="space-y-20">

    {/* EVENT / NIGHTLIFE */}
    <div>
      <h4 className="text-2xl font-bold mb-6">
        Event / Nightlife
      </h4>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Card 1 */}
        <div
          onClick={() => setSelectedImage(photo1)}
          className="bg-zinc-900 rounded-3xl overflow-hidden group cursor-pointer"
        >
          <div className="overflow-hidden relative">
            <img
              src={photo1}
              alt=""
              className="h-[500px] w-full object-cover transition duration-700 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          </div>
        </div>

        {/* Card 4 */}
        <div
          onClick={() => setSelectedImage(photo4)}
          className="bg-zinc-900 rounded-3xl overflow-hidden group cursor-pointer"
        >
          <div className="overflow-hidden relative">
            <img
              src={photo4}
              alt=""
              className="h-[500px] w-full object-cover transition duration-700 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          </div>
        </div>

        {/* Card 7 */}
        <div
          onClick={() => setSelectedImage(photo7)}
          className="bg-zinc-900 rounded-3xl overflow-hidden group cursor-pointer"
        >
          <div className="overflow-hidden relative">
            <img
              src={photo7}
              alt=""
              className="h-[500px] w-full object-cover transition duration-700 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          </div>
        </div>

      </div>
    </div>

    {/* SPORTS */}
    <div>
      <h4 className="text-2xl font-bold mb-6">
        Sports
      </h4>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Card 2 */}
        <div
          onClick={() => setSelectedImage(photo2)}
          className="bg-zinc-900 rounded-3xl overflow-hidden group cursor-pointer"
        >
          <div className="overflow-hidden relative">
            <img
              src={photo2}
              alt=""
              className="h-[500px] w-full object-cover transition duration-700 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          </div>
        </div>

        {/* Card 5 */}
        <div
          onClick={() => setSelectedImage(photo5)}
          className="bg-zinc-900 rounded-3xl overflow-hidden group cursor-pointer"
        >
          <div className="overflow-hidden relative">
            <img
              src={photo5}
              alt=""
              className="h-[500px] w-full object-cover transition duration-700 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          </div>
        </div>

        {/* Card 8 */}
        <div
          onClick={() => setSelectedImage(photo8)}
          className="bg-zinc-900 rounded-3xl overflow-hidden group cursor-pointer"
        >
          <div className="overflow-hidden relative">
            <img
              src={photo8}
              alt=""
              className="h-[500px] w-full object-cover transition duration-700 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          </div>
        </div>

      </div>
    </div>

    {/* LIFESTYLE */}
    <div>
      <h4 className="text-2xl font-bold mb-6">
        Lifestyle
      </h4>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Card 3 */}
        <div
          onClick={() => setSelectedImage(photo3)}
          className="bg-zinc-900 rounded-3xl overflow-hidden group cursor-pointer"
        >
          <div className="overflow-hidden relative">
            <img
              src={photo3}
              alt=""
              className="h-[500px] w-full object-cover transition duration-700 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          </div>
        </div>

        {/* Card 6 */}
        <div
          onClick={() => setSelectedImage(photo6)}
          className="bg-zinc-900 rounded-3xl overflow-hidden group cursor-pointer"
        >
          <div className="overflow-hidden relative">
            <img
              src={photo6}
              alt=""
              className="h-[500px] w-full object-cover transition duration-700 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          </div>
        </div>

        {/* Card 9 */}
        <div
          onClick={() => setSelectedImage(photo9)}
          className="bg-zinc-900 rounded-3xl overflow-hidden group cursor-pointer"
        >
          <div className="overflow-hidden relative">
            <img
              src={photo9}
              alt=""
              className="h-[500px] w-full object-cover transition duration-700 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          </div>
        </div>

      </div>
    </div>

  </div>
</section>
              
      {/* About */}
      <section className="px-8 py-32 border-t border-white/10">
        <p className="text-gray-400 uppercase tracking-[0.3em] text-sm mb-4">
          About
        </p>

        <h3 className="text-4xl md:text-5xl font-bold max-w-3xl mb-6">
          Visual storytelling for events, portraits, and creative moments.
        </h3>

        <p className="text-gray-400 max-w-2xl leading-8">
          inertia visuals focuses on capturing atmosphere, emotion, movement,
          and style. Whether it’s a high-energy event or a clean portrait
          session, the goal is to create photos that feel memorable, polished,
          and alive.
        </p>
      </section>

      {/* Services */}
      <section id="services" className="px-8 py-32 border-t border-white/10">
        <p className="text-gray-400 uppercase tracking-[0.3em] text-sm mb-4">
          Services
        </p>

        <h3 className="text-4xl md:text-5xl font-bold max-w-3xl mb-10">
          Photography services for moments that matter.
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-zinc-900 p-8 rounded-3xl border border-white/10">
            <h4 className="text-xl font-semibold mb-3">Event Photography</h4>
            <p className="text-gray-400">
              Coverage for parties, birthdays, nightlife, and special occasions.
            </p>
          </div>

          <div className="bg-zinc-900 p-8 rounded-3xl border border-white/10">
            <h4 className="text-xl font-semibold mb-3">Sports Photography</h4>
            <p className="text-gray-400">
              Action-focused shots that capture intensity, motion, and emotion.
            </p>
          </div>

          <div className="bg-zinc-900 p-8 rounded-3xl border border-white/10">
            <h4 className="text-xl font-semibold mb-3">Portrait Sessions</h4>
            <p className="text-gray-400">
              Clean individual shots for personal branding, lifestyle, and
              creative concepts.
            </p>
          </div>
        </div>
      </section>

      {/* Packages */}
      <section id="packages" className="px-8 py-32 border-t border-white/10">
        <p className="text-gray-400 uppercase tracking-[0.3em] text-sm mb-4">
          Packages
        </p>

        <h3 className="text-4xl md:text-5xl font-bold max-w-3xl mb-10">
          Simple packages for different shoot needs.
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-zinc-900 p-8 rounded-3xl border border-white/10">
            <h4 className="text-xl font-semibold mb-3">Quick Session</h4>
            <p className="text-gray-400 mb-6">Short portrait or creative shoot.</p>
            <p className="text-3xl font-bold">Contact for price</p>
          </div>

          <div className="bg-white text-black p-8 rounded-3xl">
            <h4 className="text-xl font-semibold mb-3">Event Coverage</h4>
            <p className="text-gray-600 mb-6">
              Birthdays, parties, nightlife, and special events.
            </p>
            <p className="text-3xl font-bold">Contact for price</p>
          </div>

          <div className="bg-zinc-900 p-8 rounded-3xl border border-white/10">
            <h4 className="text-xl font-semibold mb-3">Sports Coverage</h4>
            <p className="text-gray-400 mb-6">
              Action shots, team moments, and game highlights.
            </p>
            <p className="text-3xl font-bold">Contact for price</p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="px-8 py-24 bg-zinc-950 border-t border-white/10"
      >
        <h3 className="text-3xl font-bold mb-4">Book a Shoot</h3>

        <p className="text-gray-400 max-w-xl mb-8">
          Ready to capture your next event, portrait session, or creative
          concept? Reach out and let’s make it happen.
        </p>

        <div className="flex flex-col md:flex-row gap-4">
          <a
            href="mailto:youremail@example.com"
            className="bg-white text-black px-6 py-3 rounded-full font-semibold text-center"
          >
            Email Me
          </a>

          <a
            href="https://instagram.com/"
            target="_blank"
            className="border border-white/20 px-6 py-3 rounded-full font-semibold text-center"
          >
            Instagram
          </a>
        </div>
      </section>

      {/* Fullscreen Viewer */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center z-50 p-6"
        >
          <p className="absolute top-6 right-8 text-gray-400 text-sm">
            Click anywhere to close
          </p>

          <img
            src={selectedImage}
            alt=""
            className="max-h-[90vh] max-w-[90vw] object-contain rounded-2xl shadow-2xl border border-white/10"
          />
        </div>
      )}
    </div>
  )
}

export default App
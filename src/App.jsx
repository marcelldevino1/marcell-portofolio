import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ArrowRight, Play } from "lucide-react";
import TargetCursor from "./TargetCursor";
import StaggeredMenu from "./StaggeredMenu";

const greetings = [
  "Hello", "Bonjour", "Hola", "Ciao", "Konnichiwa",
  "Guten Tag", "Namaste", "Salaam", "Merhaba", "Privet",
  "Nǐ hǎo", "Anyoung", "Sawatdee", "Mingalaba", "Xin chào",
  "Jambo", "Ahoj", "Szia", "Cześć", "Hei",
  "Hej", "Hallo", "Kumusta", "Aloha",
  "Halo Nama saya\nMarcell Devino"
];

const positions = greetings.map((_, i) => {
  if (i === greetings.length - 1) return { x: 0, y: 0 };
  const randomX = Math.floor(Math.random() * 70) - 35;
  const randomY = Math.floor(Math.random() * 70) - 35;
  return { x: `${randomX}vw`, y: `${randomY}vh` };
});

const projects = [
  { 
    title: "Landing Page Esport Team", 
    category: "Landing page", 
    year: "2026",
    image: "/foto-1.png",
    link: "https://bogidn.vercel.app/"
  },
  { 
    title: "Managament Esport Team", 
    category: "Dashboard Management System", 
    year: "2025",
    image: "/foto-2.png",
    link: "https://aubo-office.vercel.app/"
  },
  { 
    title: "Single E-Commerce Website", 
    category: "Single Vendor E-Commerce Website", 
    year: "2025",
    image: "/foto-3.png",
    link: "https://www.prosolutions.pro/"
  },
  { 
    title: "Portofolio", 
    category: "Portofolio UI/UX Designer", 
    year: "2024",
    image: "/foto-4.png",
    link: "https://portofolio-pi-self.vercel.app/"
  }
];

const menuItems = [
  { label: 'Beranda', ariaLabel: 'Ke Beranda', link: '#hero' },
  { label: 'Tentang', ariaLabel: 'Tentang Saya', link: '#about' },
  { label: 'Porto', ariaLabel: 'Lihat Portofolio', link: '#works' },
  { label: 'Kontak', ariaLabel: 'Hubungi Saya', link: '#contact' }
];

const socialItems = [
  { label: 'WhattsApp', link: 'https://api.whatsapp.com/send/?phone=6283171716843' },
  { label: 'GitHub', link: 'https://github.com/marcelldevino1' },
  { label: 'Instagram', link: 'https://www.instagram.com/nethxs_code/' }
];

const floatingBadges = [
  { text: "#React", top: "25%", left: "10%", rotate: -12, delay: 0 },
  { text: "#Node.js", top: "35%", right: "12%", rotate: 15, delay: 0.5 },
  { text: "#Tailwind", bottom: "35%", left: "15%", rotate: 8, delay: 1.2 },
  { text: "#WebDev", bottom: "25%", right: "18%", rotate: -15, delay: 1.8 },
  { text: "#Next.js", top: "18%", right: "30%", rotate: 6, delay: 2.5 },
  { text: "#UI/UX", bottom: "20%", left: "30%", rotate: -8, delay: 0.8 }
];

const Preloader = ({ onComplete }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < greetings.length - 1) {
      let delay = 100;
      const total = greetings.length;
      
      if (index < 5) {
        delay = 600 - (index * 100);
      } else if (index > total - 6) {
        delay = 100 + ((index - (total - 6)) * 200);
      } else {
        delay = 60;
      }

      const timeout = setTimeout(() => setIndex(index + 1), delay);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(onComplete, 2500);
      return () => clearTimeout(timeout);
    }
  }, [index, onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111] text-white overflow-hidden cursor-none"
      exit={{ 
        y: "-100vh", 
        borderBottomLeftRadius: "50%", 
        borderBottomRightRadius: "50%" 
      }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
    >
      <AnimatePresence mode="wait">
        <motion.h1
          key={index}
          initial={{ opacity: 0, scale: 0.5, x: positions[index].x, y: positions[index].y }}
          animate={{ opacity: 1, scale: 1, x: positions[index].x, y: positions[index].y }}
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: index === greetings.length - 1 ? 0.8 : 0.15, ease: "easeOut" }}
          className="absolute text-4xl md:text-8xl font-extrabold uppercase tracking-wider text-center px-4 w-full"
        >
          <span 
            className="whitespace-pre-line"
            style={{ 
              WebkitTextStroke: index % 2 === 0 ? "0px" : "2px white", 
              color: index % 2 === 0 ? "white" : "transparent" 
            }}
          >
            {greetings[index]}
          </span>
        </motion.h1>
      </AnimatePresence>
    </motion.div>
  );
};

const Hero = () => {
  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="min-h-screen flex flex-col items-center justify-center px-8 md:px-24 pt-24 pb-20 bg-[#f4f4f5] relative overflow-hidden text-center z-10">
      
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-white rounded-full blur-[100px] -z-10 pointer-events-none opacity-80"></div>
      <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-orange-200/40 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
      <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-orange-300/30 rounded-full blur-[100px] -z-10 pointer-events-none"></div>

      {floatingBadges.map((badge, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1, y: [0, -15, 0] }}
          transition={{ 
            opacity: { duration: 0.8, delay: 0.5 + badge.delay },
            scale: { duration: 0.8, delay: 0.5 + badge.delay, type: "spring" },
            y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: badge.delay }
          }}
          className="absolute bg-white px-6 py-3 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.08)] text-base font-extrabold text-[#111] cursor-target hidden md:flex items-center justify-center z-0"
          style={{
            top: badge.top,
            left: badge.left,
            right: badge.right,
            bottom: badge.bottom,
            rotate: `${badge.rotate}deg`
          }}
        >
          {badge.text}
        </motion.div>
      ))}

      <div className="z-20 w-full max-w-5xl flex flex-col items-center">
        
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
          className="text-6xl md:text-[8rem] font-extrabold tracking-tighter text-[#111] leading-[0.95] mb-8 cursor-target"
        >
          Menciptakan <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-400 drop-shadow-sm">
            Pengalaman
          </span> <br />
          Digital.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="text-gray-500 max-w-2xl font-medium text-lg md:text-2xl leading-relaxed cursor-target mb-12"
        >
          Full-stack Developer yang berfokus membangun produk web yang <span className="text-[#111] font-bold">cepat, terukur,</span> dan <span className="text-[#111] font-bold">menarik secara visual.</span>
        </motion.p>

        {/* Tombol Mulai Proyek ini kita beri data-theme agar kursornya jadi hitam saat di-hover */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="flex flex-col md:flex-row gap-6 items-center"
        >
          <button onClick={() => handleScrollTo('works')} data-theme="dark-cursor" className="group bg-gradient-to-r from-orange-500 to-orange-400 text-white pl-8 pr-6 py-4 rounded-full font-bold text-lg flex items-center gap-4 shadow-[0_0_30px_rgba(249,115,22,0.4)] hover:shadow-[0_0_40px_rgba(249,115,22,0.6)] hover:scale-105 transition-all duration-300 cursor-target">
            <span>Mulai Proyek</span>
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform"/>
          </button>
          
          <button onClick={() => handleScrollTo('works')} className="group bg-white text-[#111] px-8 py-4 rounded-full font-bold text-lg flex items-center gap-3 shadow-sm hover:shadow-md hover:bg-gray-50 transition-all duration-300 cursor-target">
            <Play size={20} fill="currentColor" />
            <span>Lihat Karya</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
};

// Section ini kita beri data-theme
const SlantedMarquee = () => (
  <section data-theme="dark-cursor" className="py-6 bg-orange-500 text-white overflow-hidden -rotate-2 scale-110 relative z-30 shadow-xl my-10 cursor-target">
    <div className="flex whitespace-nowrap overflow-hidden">
      <motion.div
        animate={{ x: [0, -1000] }}
        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
        className="flex items-center gap-4 md:gap-8 text-2xl md:text-4xl font-extrabold uppercase tracking-widest"
      >
        <span>Full Stack Developer</span>
        <span>✦</span>
        <span className="stroke-text-white" style={{ WebkitTextStroke: "1px white", color: "transparent" }}>Full Stack Developer</span>
        <span>✦</span>
        <span>Full Stack Developer</span>
        <span>✦</span>
        <span className="stroke-text-white" style={{ WebkitTextStroke: "1px white", color: "transparent" }}>Full Stack Developer</span>
        <span>✦</span>
        <span>Full Stack Developer</span>
        <span>✦</span>
        <span className="stroke-text-white" style={{ WebkitTextStroke: "1px white", color: "transparent" }}>Full Stack Developer</span>
      </motion.div>
    </div>
  </section>
);

const About = () => (
  <section id="about" className="bg-[#111] text-white py-40 md:py-80 px-8 md:px-24 flex flex-col items-center text-center relative z-20 rounded-t-[0rem] -mt-10">
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
      className="max-w-5xl mx-auto"
    >
      <h2 className="text-2xl md:text-5xl font-medium leading-[1.4] mb-10 text-gray-200 cursor-target">
        Saya Marcell Devino, seorang Full Stack Developer yang menciptakan pengalaman digital yang cepat, terukur, dan imersif, menggabungkan kreativitas dengan ketepatan teknik.
      </h2>
      <p className="text-gray-400 text-base md:text-xl max-w-3xl mx-auto mb-16 leading-relaxed cursor-target">
        Saya berspesialisasi dalam mengembangkan platform SaaS, produk berbasis AI, dan pengalaman web interaktif menggunakan teknologi seperti React, Next.js, dan Node.js.
      </p>
      
      {/* Tombol About ini kita beri data-theme karena warnanya oranye */}
      <button data-theme="dark-cursor" className="bg-orange-500 text-[#111] pl-6 md:pl-8 pr-2 py-2 rounded-full font-bold flex items-center gap-4 md:gap-6 hover:bg-orange-400 transition-colors mx-auto w-fit group cursor-target">
        <span className="text-base md:text-lg">Tentang Saya</span>
        <div className="bg-[#111] text-orange-500 p-2 rounded-full flex items-center justify-center group-hover:rotate-45 transition-transform duration-300">
          <ArrowUpRight size={18} strokeWidth={3} className="md:w-5 md:h-5" />
        </div>
      </button>
    </motion.div>
  </section>
);

const WorksGrid = () => (
  <section id="works" className="bg-[#f4f4f5] py-20 md:py-32 px-4 md:px-24 relative z-30 min-h-screen">
    <div className="max-w-7xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-16 gap-4"
      >
        <h2 className="text-4xl md:text-8xl font-extrabold tracking-tighter text-[#111] cursor-target w-fit">Proyek <br className="hidden md:block"/> Pilihan.</h2>
        <p className="text-gray-500 max-w-xs text-left md:text-right text-base md:text-lg font-medium cursor-target">Kumpulan karya terbaru saya dalam pengembangan web.</p>
      </motion.div>
      
      <div className="grid md:grid-cols-2 gap-10">
        {projects.map((project, idx) => (
          <a
            key={idx}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group block cursor-target shadow-lg hover:shadow-2xl transition-all duration-500 bg-white overflow-hidden rounded-2xl"
          >
            <div className="relative w-full h-[400px] overflow-hidden">
              
              {/* Overlay Hover berwarna oranye ini diberi data-theme */}
              <div data-theme="dark-cursor" className="absolute inset-0 bg-orange-500 translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-in-out z-10 flex items-center justify-center">
                <span className="text-white text-xl md:text-3xl font-bold tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200">
                  Lihat Proyek
                </span>
              </div>

              {project.image ? (
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover absolute inset-0 group-hover:scale-105 transition-transform duration-500"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-gray-400 font-bold text-lg bg-gray-200">
                  [Pratinjau]
                </div>
              )}

              <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/80 to-transparent z-10">
                <h3 className="text-2xl md:text-3xl font-bold text-white group-hover:text-orange-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-orange-300 font-medium mt-2">
                  {project.category}
                </p>
                <span className="text-gray-300 font-bold text-sm">
                  {project.year}
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  </section>
);

// Section Contact ini diberi data-theme
const ContactCTA = () => (
  <section data-theme="dark-cursor" id="contact" className="bg-orange-500 text-white py-20 md:py-32 px-4 md:px-24 flex flex-col items-center text-center relative z-40">
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center w-full max-w-7xl"
    >
      <h2 className="text-5xl md:text-[10rem] font-extrabold tracking-tighter mb-4 md:mb-6 uppercase leading-none cursor-target">
        Mari Berdiskusi
      </h2>
      <p className="text-orange-100 text-lg md:text-2xl mb-8 md:mb-12 max-w-3xl font-medium leading-relaxed cursor-target px-4">
        Siap untuk mewujudkan ide Anda? Baik itu aplikasi mobile atau platform full-stack, kirimkan saya pesan dan mari kita bangun sesuatu yang hebat bersama.
      </p>
      <a href="mailto:marcelldevino7@gmail.com" className="bg-[#111] text-white px-8 md:px-12 py-4 md:py-6 rounded-full text-lg md:text-2xl font-bold uppercase tracking-widest hover:scale-105 hover:bg-white hover:text-[#111] transition-all duration-300 mb-16 md:mb-24 cursor-target break-all mx-4">
        marcelldevino7@gmail.com
      </a>

      <div className="w-full flex flex-col md:flex-row justify-between items-center pt-8 md:pt-10 border-t border-orange-400 text-orange-100 text-xs md:text-sm font-bold uppercase tracking-wider gap-6">
        <p className="cursor-target text-center">© {new Date().getFullYear()} MD. HAK CIPTA DILINDUNGI.</p>
        <div className="flex gap-6 md:gap-8">
          <a href="https://api.whatsapp.com/send/?phone=6283171716843" className="hover:text-white transition-colors cursor-target">WhattsApp</a>
          <a href="https://github.com/marcelldevino1" className="hover:text-white transition-colors cursor-target">GitHub</a>
          <a href="https://www.instagram.com/nethxs_code/" className="hover:text-white transition-colors cursor-target">Instagram</a>
        </div>
      </div>
    </motion.div>
  </section>
);

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const handleMouseOver = (e) => {
      const darkCursorTarget = e.target.closest('[data-theme="dark-cursor"]');
      
      if (darkCursorTarget) {
        document.documentElement.style.setProperty('--cursor-color', '#111111');
        document.documentElement.style.setProperty('--cursor-dot', '#111111');
      } else {
        // Kalau background biasa, ubah kursor balik ke Oranye/Putih
        document.documentElement.style.setProperty('--cursor-color', '#f97316'); 
        document.documentElement.style.setProperty('--cursor-dot', '#ffffff'); 
      }
    };

    window.addEventListener('mouseover', handleMouseOver);
    return () => window.removeEventListener('mouseover', handleMouseOver);
  }, []);

  return (
    <main className="bg-[#f4f4f5] selection:bg-[#111] selection:text-white font-sans min-h-screen overflow-x-hidden">
      
      <TargetCursor spinDuration={2} hideDefaultCursor parallaxOn hoverDuration={0.2} />

      <AnimatePresence mode="wait">
        {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>
      
      {!isLoading && (
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ duration: 0.5 }}
        >
          <StaggeredMenu
            position="right"
            items={menuItems}
            socialItems={socialItems}
            displaySocials
            displayItemNumbering={true}
            menuButtonColor="#111"
            openMenuButtonColor="#111"
            changeMenuColorOnOpen={false}
            colors={['#fdba74', '#f97316']}
            accentColor="#f97316"
          />
          <Hero />
          <SlantedMarquee />
          <About />
          <WorksGrid />
          <ContactCTA />
        </motion.div>
      )}
    </main>
  );
}
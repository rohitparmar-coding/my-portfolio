import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import {
  FaGithub,
  FaLinkedin,
  FaDownload,
  FaArrowRight,
} from "react-icons/fa";

import profile from "../assets/profile.jpeg";
import resume from '../assets/resume.pdf';

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen bg-slate-950 flex items-center relative overflow-hidden pt-24"
    >
      {/* Background Glow */}
      <div className="absolute w-96 h-96 bg-cyan-500/20 blur-[120px] rounded-full -top-24 -left-24"></div>
      <div className="absolute w-96 h-96 bg-indigo-500/20 blur-[120px] rounded-full bottom-0 right-0"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-12 items-center">

        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="text-cyan-400 text-lg mb-3">
            Hello, I'm
          </p>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
            Rohit <span className="text-cyan-400">Parmar</span>
          </h1>

          <div className="mt-6 text-2xl md:text-3xl font-semibold text-gray-300 h-16">
            <TypeAnimation
              sequence={[
                "MERN Stack Developer",
                2000,
                "Frontend Developer",
                2000,
                "React Developer",
                2000,
                "Competitive Programmer",
                2000,
              ]}
              repeat={Infinity}
            />
          </div>

          <p className="text-gray-400 mt-6 max-w-xl leading-8">
            I build fast, responsive and scalable web applications using
            React, Node.js, Express.js and MongoDB.
            Passionate about solving DSA problems and crafting modern UI.
          </p>

          <div className="flex flex-wrap gap-5 mt-10">

            <button className="bg-cyan-500 hover:bg-cyan-600 px-8 py-4 rounded-full flex items-center gap-3 duration-300">
              Hire Me
              <FaArrowRight />
            </button>

            <a
              href={resume}
              download
              className="border border-cyan-500 px-8 py-4 rounded-full flex items-center gap-3 hover:bg-cyan-500 duration-300"
            >
              <FaDownload />
              Resume
            </a>

          </div>

          <div className="flex gap-6 mt-10">

            <a href="https://github.com/rohitparmar-coding">
              <FaGithub
                size={32}
                className="hover:text-cyan-400 duration-300"
              />
            </a>

            <a href="https://www.linkedin.com/in/rohit-parmar-1b600a254/">
              <FaLinkedin
                size={32}
                className="hover:text-cyan-400 duration-300"
              />
            </a>

          </div>
        </motion.div>

        {/* RIGHT */}

        <motion.div
          initial={{ opacity: 0, scale: .8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >

          <div className="relative">

            <div className="absolute inset-0 bg-cyan-500 rounded-full blur-3xl opacity-30 animate-pulse"></div>

            <img
              src={profile}
              alt="Profile"
              className="relative w-72 sm:w-80 md:w-96 lg:w-[420px] rounded-full border-4 border-cyan-500 object-cover"
            />

          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
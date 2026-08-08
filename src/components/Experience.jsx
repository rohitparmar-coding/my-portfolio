import { motion } from "framer-motion";
import experience from "../data/experience";

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-24 bg-slate-900 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
          className="text-4xl font-bold text-center mb-20"
        >
          Work <span className="text-cyan-400">Experience</span>
        </motion.h2>

        <div className="relative">

          {/* Vertical Line */}
          <div className="hidden md:block absolute left-6 top-0 w-1 h-full bg-cyan-500"></div>

          {experience.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity:0,x:-50 }}
              whileInView={{ opacity:1,x:0 }}
              transition={{ duration:.8 }}
              className="relative md:pl-20 mb-12"
            >
              {/* Timeline Dot */}
              <div className="hidden md:flex absolute left-0 w-12 h-12 bg-cyan-500 rounded-full items-center justify-center text-white font-bold">
                {index + 1}
              </div>

              <div className="bg-slate-800 border border-slate-700 rounded-2xl p-8 hover:border-cyan-400 duration-300 shadow-lg">

                <h3 className="text-2xl font-bold text-cyan-400">
                  {item.role}
                </h3>

                <p className="text-gray-400 mt-2">
                  {item.company}
                </p>

                <p className="text-gray-500 mb-5">
                  {item.duration}
                </p>

                <p className="text-gray-300 leading-7">
                  {item.description}
                </p>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Experience;
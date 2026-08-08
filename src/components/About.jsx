import { motion } from "framer-motion";

const stats = [
  { number: "3+", title: "Projects" },
  { number: "100+", title: "LeetCode Problems" },
  { number: "160", title: "GFG Challenge" },
  { number: "1", title: "Internship" },
];

const About = () => {
  return (
    <section
      id="about"
      className="py-24 bg-slate-900 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity:0,y:40 }}
          whileInView={{ opacity:1,y:0 }}
          transition={{ duration:.8 }}
          className="text-4xl font-bold text-center mb-16"
        >
          About <span className="text-cyan-400">Me</span>
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <motion.div
            initial={{ opacity:0,x:-80 }}
            whileInView={{ opacity:1,x:0 }}
            transition={{ duration:.8 }}
          >
            <h3 className="text-3xl font-semibold mb-6">
              MERN Stack Developer
            </h3>

            <p className="text-gray-400 leading-8">
              I'm Rohit Parmar, a B.Tech Computer Science student
              passionate about building modern web applications
              using React, Node.js, Express and MongoDB.
            </p>

            <p className="text-gray-400 leading-8 mt-6">
              I enjoy solving DSA problems, learning new technologies
              and creating responsive user interfaces with
              beautiful animations.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-6">

              <div>
                <h4 className="font-semibold text-cyan-400">
                  Education
                </h4>

                <p className="text-gray-400 mt-2">
                  B.Tech CSE
                </p>

                <p className="text-gray-500">
                  Bansal College of Engineering
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-cyan-400">
                  Location
                </h4>

                <p className="text-gray-400 mt-2">
                  Bhopal, MP
                </p>
              </div>

            </div>

          </motion.div>

          <motion.div
            initial={{ opacity:0,x:80 }}
            whileInView={{ opacity:1,x:0 }}
            transition={{ duration:.8 }}
          >

            <div className="grid grid-cols-2 gap-6">

              {stats.map((item,index)=>(
                <div
                  key={index}
                  className="bg-slate-800 rounded-2xl p-8 text-center border border-slate-700 hover:border-cyan-400 duration-300"
                >
                  <h3 className="text-4xl font-bold text-cyan-400">
                    {item.number}
                  </h3>

                  <p className="text-gray-400 mt-3">
                    {item.title}
                  </p>
                </div>
              ))}

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default About;
import { motion } from "framer-motion";
import skills from "../data/skills";

const Skills = () => {
  return (
    <section
      id="skills"
      className="py-24 bg-slate-950 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity:0,y:40 }}
          whileInView={{ opacity:1,y:0 }}
          transition={{ duration:.8 }}
          className="text-4xl font-bold text-center mb-16"
        >
          My <span className="text-cyan-400">Skills</span>
        </motion.h2>

        <div className="grid
                        grid-cols-2
                        sm:grid-cols-3
                        md:grid-cols-4
                        lg:grid-cols-6
                        gap-6">

          {skills.map((skill,index)=>{

            const Icon = skill.icon;

            return(
              <motion.div
                key={index}
                whileHover={{
                  y:-10,
                  scale:1.05
                }}
                className="bg-slate-900 border border-slate-700 rounded-2xl p-8 text-center cursor-pointer hover:border-cyan-400 duration-300"
              >

                <Icon
                  className={`${skill.color} text-6xl mx-auto`}
                />

                <h3 className="mt-5 font-semibold">
                  {skill.name}
                </h3>

              </motion.div>
            )

          })}

        </div>

      </div>
    </section>
  );
};

export default Skills;
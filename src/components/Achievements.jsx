import { motion } from "framer-motion";
import { FaCode, FaLaptopCode, FaCertificate } from "react-icons/fa";

const achievements = [
  {
    icon: <FaCode size={35} />,
    title: "100+ LeetCode Problems",
    description: "Solved 100+ coding problems focusing on DSA and problem-solving.",
  },
  {
    icon: <FaLaptopCode size={35} />,
    title: "160 Days GFG Challenge",
    description: "Successfully completed the GeeksforGeeks Daily DSA Challenge.",
  },
  {
    icon: <FaCertificate size={35} />,
    title: "Frontend Developer Intern",
    description: "Completed Frontend Internship at VaultofCodes.",
  },
];

const Achievements = () => {
  return (
    <section id="achievements" className="py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-16">
          My <span className="text-cyan-400">Achievements</span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {achievements.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="bg-slate-800 p-8 rounded-2xl border border-slate-700 hover:border-cyan-400 duration-300"
            >

              <div className="text-cyan-400">
                {item.icon}
              </div>

              <h3 className="text-2xl font-semibold mt-6">
                {item.title}
              </h3>

              <p className="text-gray-400 mt-4">
                {item.description}
              </p>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Achievements;
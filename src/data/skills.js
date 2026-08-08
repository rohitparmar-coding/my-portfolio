import {
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaHtml5,
  FaCss3Alt,
  FaJs,
} from "react-icons/fa";
import { FaCode } from "react-icons/fa";
import { AiOutlineConsoleSql } from "react-icons/ai";

import {
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiCplusplus,
  SiGithub,
} from "react-icons/si";


const skills = [
  {
    name: "HTML",
    icon: FaHtml5,
    color: "text-orange-500",
  },
  {
    name: "CSS",
    icon: FaCss3Alt,
    color: "text-blue-500",
  },
  {
    name: "JavaScript",
    icon: FaJs,
    color: "text-yellow-400",
  },
  {
    name: "React",
    icon: FaReact,
    color: "text-cyan-400",
  },
  {
    name: "Tailwind",
    icon: SiTailwindcss,
    color: "text-sky-400",
  },
  {
    name: "Node.js",
    icon: FaNodeJs,
    color: "text-green-500",
  },
  {
    name: "Express",
    icon: SiExpress,
    color: "text-white",
  },
  {
    name: "MongoDB",
    icon: SiMongodb,
    color: "text-green-400",
  },
  {
    name: "C++",
    icon: SiCplusplus,
    color: "text-blue-600",
  },
  {
    name: "SQL",
    icon: AiOutlineConsoleSql,
    color: "text-red-500",
  },
  {
    name: "GitHub",
    icon: SiGithub,
    color: "text-white",
  },
  {
    name: "VS Code",
    icon: FaCode,
    color: "text-blue-500",
  },
];

export default skills;
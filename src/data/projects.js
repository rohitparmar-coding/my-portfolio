import studyNotion from "../assets/studynotion.jpeg";
import ecommerce from "../assets/ecommerce.png";
import portfolio from "../assets/portfolio.jpeg";
import jobportal from "../assets/jobportal.jpeg";

const projects = [
  {
    id: 1,
    title: "StudyNotion",
    category: "MERN Stack",
    image: studyNotion,
    description:
      "A full-stack MERN learning management system where students can browse, purchase, and access courses. Instructors can create, update, and manage courses with secure authentication and payment integration.",
    tech: [
      "React",
      "Tailwind CSS",
      "Redux Toolkit",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Cloudinary",
      "Razorpay",
    ],
    github: "https://github.com/rohitparmar-coding",
    live: "#",
  },

  {
    id: 2,
    title: "E-Commerce Website",
    category: "MERN Stack",
    image: ecommerce,
    description:
      "A modern e-commerce application featuring product browsing, shopping cart, authentication, wishlist, checkout, and responsive design for a seamless shopping experience.",
    tech: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
    ],
   github: "https://github.com/rohitparmar-coding",
    live: "#",
  },

  {
    id: 3,
    title: "Job Portal Application",
    category: "MERN Stack",
    image: jobportal,
    description:
      "A job portal that allows recruiters to post jobs and manage applications while job seekers can search, filter, apply, and track their job applications through personalized dashboards.",
    tech: [
      "React",
      "Tailwind CSS",
      "Redux Toolkit",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Nodemailer",
      "Cloudinary",
    ],
   github: "https://github.com/rohitparmar-coding",
    live: "#",
  },

  {
    id: 4,
    title: "Developer Portfolio",
    category: "Frontend",
    image: portfolio,
    description:
      "A premium portfolio website built with React, Tailwind CSS, and Framer Motion featuring smooth animations, responsive layouts, project showcases, and a modern user interface.",
    tech: [
      "React",
      "Tailwind CSS",
      "Framer Motion",
      "React Icons",
      "EmailJS",
    ],
   github: "https://github.com/rohitparmar-coding",
    live: "#",
  },
];

export default projects;
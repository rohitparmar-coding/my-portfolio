import {
    FaGithub,
    FaLinkedin,
    FaArrowUp
} from "react-icons/fa";

const Footer = () => {

    const scrollTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        })
    }

    return (

        <footer className="bg-slate-900 py-10">

            <div className="max-w-7xl mx-auto px-6">

                <div className="flex flex-col md:flex-row justify-between items-center gap-8">

                    <div>

                        <h2 className="text-3xl font-bold">
                            Rohit<span className="text-cyan-400">.</span>
                        </h2>

                        <p className="text-gray-400 mt-3">
                            Full Stack MERN Developer
                        </p>

                    </div>

                    <div className="flex gap-6">

                        <a href="https://github.com/rohitparmar-coding">
                            <FaGithub size={28} />
                        </a>

                        <a href="https://www.linkedin.com/in/rohit-parmar-1b600a254/">
                            <FaLinkedin size={28} />
                        </a>

                        <button onClick={scrollTop}>
                            <FaArrowUp size={28} />
                        </button>

                    </div>

                </div>

                <hr className="my-8 border-slate-700" />

                <p className="text-center text-gray-500">
                    © 2026 Rohit Parmar. All Rights Reserved.
                </p>

            </div>

        </footer>

    )

}

export default Footer;
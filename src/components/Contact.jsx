// import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

// const Contact = () => {
//   return (
//     <section
//       id="contact"
//       className="py-24 bg-slate-950"
//     >
//       <div className="max-w-7xl mx-auto px-6">

//         <h2 className="text-4xl font-bold text-center mb-16">
//           Contact <span className="text-cyan-400">Me</span>
//         </h2>

//         <div className="grid lg:grid-cols-2 gap-14">

//           {/* Left */}

//           <div>

//             <h3 className="text-3xl font-bold mb-8">
//               Let's Work Together
//             </h3>

//             <div className="space-y-8">

//               <div className="flex items-center gap-5">

//                 <FaEnvelope className="text-cyan-400 text-2xl"/>

//                 <div>
//                   <p>Email</p>
//                   <p className="text-gray-400">
//                     rohitparmar8349@gmail.com
//                   </p>
//                 </div>

//               </div>

//               <div className="flex items-center gap-5">

//                 <FaPhone className="text-cyan-400 text-2xl"/>

//                 <div>
//                   <p>Phone</p>
//                   <p className="text-gray-400">
//                     +91 8349358956
//                   </p>
//                 </div>

//               </div>

//               <div className="flex items-center gap-5">

//                 <FaMapMarkerAlt className="text-cyan-400 text-2xl"/>

//                 <div>
//                   <p>Location</p>
//                   <p className="text-gray-400">
//                     Bhopal, India
//                   </p>
//                 </div>

//               </div>

//             </div>

//           </div>

//           {/* Right */}

//           <form className="space-y-6">

//             <input
//               type="text"
//               placeholder="Name"
//               className="w-full bg-slate-800 p-4 rounded-xl outline-none"
//             />

//             <input
//               type="email"
//               placeholder="Email"
//               className="w-full bg-slate-800 p-4 rounded-xl outline-none"
//             />

//             <input
//               type="text"
//               placeholder="Subject"
//               className="w-full bg-slate-800 p-4 rounded-xl outline-none"
//             />

//             <textarea
//               rows="6"
//               placeholder="Message"
//               className="w-full bg-slate-800 p-4 rounded-xl outline-none"
//             />

//             <button
//               className="bg-cyan-500 hover:bg-cyan-600 px-8 py-4 rounded-xl"
//             >
//               Send Message
//             </button>

//           </form>

//         </div>

//       </div>
//     </section>
//   );
// };

// export default Contact;



import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Contact = () => {
  const form = useRef();
  const [loading, setLoading] = useState(false);

  const sendEmail = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      await emailjs.sendForm(
        "service_7xd8h3n",
        "template_8uqinsq",
        form.current,
        {
          publicKey: "LuEUsdJcs7-uXiH2A",
        }
      );

      alert("Message sent successfully! ✅");

      form.current.reset();
    } catch (error) {
      console.error("EmailJS Error:", error);

      alert("Failed to send message ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-slate-950 text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-cyan-400 font-semibold mb-3">
            GET IN TOUCH
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            Contact <span className="text-cyan-400">Me</span>
          </h2>

          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            Have a project in mind or want to discuss an opportunity?
            Feel free to send me a message.
          </p>
        </div>

        {/* Contact Content */}
        <div className="grid lg:grid-cols-2 gap-12">

          {/* Contact Information */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">

            <h3 className="text-2xl font-bold mb-8">
              Let's Work Together
            </h3>

            <p className="text-gray-400 leading-7 mb-10">
              I'm always interested in hearing about new projects,
              opportunities and ideas. Send me a message and I'll
              get back to you as soon as possible.
            </p>

            {/* Email */}
            <div className="flex items-center gap-5 mb-7">
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                <FaEnvelope />
              </div>

              <div>
                <p className="font-semibold">
                  Email
                </p>

                <a
                  href="mailto:rohitparmar8349@gmail.com"
                  className="text-gray-400 hover:text-cyan-400 transition"
                >
                  rohitparmar8349@gmail.com
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-5 mb-7">
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                <FaPhone />
              </div>

              <div>
                <p className="font-semibold">
                  Phone
                </p>

                <p className="text-gray-400">
                  +91 8349358956
                </p>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                <FaMapMarkerAlt />
              </div>

              <div>
                <p className="font-semibold">
                  Location
                </p>

                <p className="text-gray-400">
                  Bhopal, India
                </p>
              </div>
            </div>

          </div>

          {/* Contact Form */}
          <form
            ref={form}
            onSubmit={sendEmail}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-8"
          >

            <div className="grid sm:grid-cols-2 gap-5">

              {/* Name */}
              <div>
                <label className="block text-sm text-gray-400 mb-2">
                  Your Name
                </label>

                <input
                  type="text"
                  name="user_name"
                  placeholder="Enter your name"
                  required
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-cyan-400 transition"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm text-gray-400 mb-2">
                  Your Email
                </label>

                <input
                  type="email"
                  name="user_email"
                  placeholder="Enter your email"
                  required
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-cyan-400 transition"
                />
              </div>

            </div>

            {/* Subject */}
            <div className="mt-5">

              <label className="block text-sm text-gray-400 mb-2">
                Subject
              </label>

              <input
                type="text"
                name="subject"
                placeholder="Enter subject"
                required
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-cyan-400 transition"
              />

            </div>

            {/* Message */}
            <div className="mt-5">

              <label className="block text-sm text-gray-400 mb-2">
                Message
              </label>

              <textarea
                name="message"
                rows="6"
                placeholder="Write your message..."
                required
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-cyan-400 transition resize-none"
              />

            </div>

            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              className="mt-6 w-full bg-cyan-500 hover:bg-cyan-600 disabled:bg-gray-600 py-3 rounded-xl font-semibold transition"
            >
              {loading ? "Sending..." : "Send Message 🚀"}
            </button>

          </form>

        </div>

      </div>
    </section>
  );
};

export default Contact;
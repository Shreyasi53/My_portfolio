import { useState } from "react";
import { Mail, Github, Linkedin, Send } from "lucide-react";
import axios from "axios";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setStatus("sending");
    setErrorMessage("");

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/contact`,
        formData,
      );

      console.log(response.data);

      setStatus("success");

      setFormData({
        name: "",
        email: "",
        message: "",
      });

      setTimeout(() => {
        setStatus("idle");
      }, 3000);
    } catch (error) {
      console.error(error);

      if (error.response?.data?.errors?.length > 0) {
        setErrorMessage(error.response.data.errors[0].msg);
      } else {
        setErrorMessage("Something went wrong. Please try again.");
      }

      setStatus("error");

      setTimeout(() => {
        setStatus("idle");
        setErrorMessage("");
      }, 4000);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="px-6 py-20 bg-gray-950/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl text-white mb-12">Get In Touch</h2>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="space-y-6">
            <p className="text-gray-400 leading-relaxed">
              I'm currently looking for internship opportunities and always open
              to discussing new projects or collaboration ideas. Feel free to
              reach out!
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm text-gray-400 mb-2"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-gray-900/50 border border-gray-800 
                           rounded-lg text-white placeholder-gray-500
                           focus:outline-none focus:border-emerald-500 transition-colors"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm text-gray-400 mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-gray-900/50 border border-gray-800 
                           rounded-lg text-white placeholder-gray-500
                           focus:outline-none focus:border-emerald-500 transition-colors"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm text-gray-400 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full px-4 py-3 bg-gray-900/50 border border-gray-800 
                           rounded-lg text-white placeholder-gray-500
                           focus:outline-none focus:border-emerald-500 transition-colors
                           resize-none"
                  placeholder="Your message..."
                />
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 bg-emerald-500 hover:bg-emerald-600 
                         text-white rounded-lg transition-all duration-300 
                         flex items-center justify-center gap-2 group"
              >
                {status === "success" ? (
                  "Message Sent!"
                ) : status === "sending" ? (
                  "Sending..."
                ) : status === "error" ? (
                  "Failed, try again!"
                ) : (
                  <>
                    Send Message
                    <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
              {errorMessage && (
                <p className="mt-3 text-sm text-red-400">{errorMessage}</p>
              )}
            </form>
          </div>

          {/* Contact Info & Social */}
          <div className="space-y-8">
            <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 space-y-6">
              <div>
                <h3 className="text-xl text-white mb-4">Connect With Me</h3>
                <p className="text-gray-400">
                  Let's connect on social media or reach out via email.
                </p>
              </div>

              <div className="space-y-4">
                <a
                  href="mailto:shreyasi.dutta53@gmail.com"
                  className="flex items-center gap-3 text-gray-300 hover:text-emerald-400 
                           transition-colors group"
                >
                  <div
                    className="p-2 bg-gray-800/50 rounded-lg group-hover:bg-emerald-500/10 
                               border border-gray-700 group-hover:border-emerald-500/30 transition-all"
                  >
                    <Mail className="w-5 h-5" />
                  </div>
                  <span>shreyasidutta53@gmail.com</span>
                </a>

                <a
                  href="https://github.com/Shreyasi53"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-300 hover:text-emerald-400 transition-colors group"
                >
                  <div className="p-2 bg-gray-800/50 rounded-lg group-hover:bg-emerald-500/10 border border-gray-700 group-hover:border-emerald-500/30 transition-all">
                    <Github className="w-5 h-5" />
                  </div>
                  <span>github.com/Shreyasi53</span>
                </a>

                <a
                  href="https://linkedin.com/in/shreyasi-duttaaa/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-300 hover:text-emerald-400 transition-colors group"
                >
                  <div className="p-2 bg-gray-800/50 rounded-lg group-hover:bg-emerald-500/10 border border-gray-700 group-hover:border-emerald-500/30 transition-all">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <span>linkedin.com/shreyasi-dutta</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

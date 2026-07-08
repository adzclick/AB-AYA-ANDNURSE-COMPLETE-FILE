import { motion } from "framer-motion";
import {
  HeartHandshake,
  MapPin,
  Phone,
  MessageCircle,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-slate-950 text-white">

      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-cyan-500/10 blur-3xl rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-blue-500/10 blur-3xl rounded-full"></div>

      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">

          {/* Company */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-6">

              <motion.div
                animate={{
                  rotate: [0, 10, -10, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 4,
                }}
                className="w-12 h-12 rounded-full bg-cyan-600 flex items-center justify-center"
              >
                <HeartHandshake size={24} />
              </motion.div>

              <h3 className="text-2xl font-bold">
                A B Aya & Nurses Centre
              </h3>

            </div>

            <p className="text-slate-400 leading-relaxed">
              Trusted home nursing, Aya & patient care services
              serving families across Rajpur Sonarpur and nearby
              areas.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4">

              <li>
                <a
                  href="#home"
                  className="text-slate-400 hover:text-cyan-400 transition"
                >
                  Home
                </a>
              </li>

              <li>
                <a
                  href="#services"
                  className="text-slate-400 hover:text-cyan-400 transition"
                >
                  Services
                </a>
              </li>

              <li>
                <a
                  href="#about"
                  className="text-slate-400 hover:text-cyan-400 transition"
                >
                  About
                </a>
              </li>

              <li>
                <a
                  href="#contact"
                  className="text-slate-400 hover:text-cyan-400 transition"
                >
                  Contact
                </a>
              </li>

            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold mb-6">
              Contact
            </h3>

            <div className="space-y-5">

              <div className="flex gap-3">
                <MapPin className="text-cyan-400 mt-1" size={20} />

                <p className="text-slate-400">
                  Dakshin Ghoshpara,
                  <br />
                  Near Sonarpur Station Rd,
                  <br />
                  Rajpur Sonarpur, WB – 700150
                </p>
              </div>

              <a
                href="tel:+919144633022"
                className="flex items-center gap-3 text-slate-400 hover:text-cyan-400 transition"
              >
                <Phone size={20} />
                +91 91446 33022
              </a>

              <motion.a
                whileHover={{
                  scale: 1.05,
                }}
                whileTap={{
                  scale: 0.95,
                }}
                href="https://wa.me/919144633022"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 px-5 py-3 rounded-full font-medium"
              >
                <MessageCircle size={18} />
                WhatsApp Chat
              </motion.a>

            </div>
          </motion.div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 mt-14 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-slate-500 text-sm">
            © 2026 A B Aya & Nurses Centre. All rights reserved.
          </p>

          <motion.p
            animate={{
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
            className="text-cyan-400 text-sm"
          >
            Serving Sonarpur with care ❤️
          </motion.p>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
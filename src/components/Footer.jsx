import { motion } from "framer-motion";
import {
  HeartHandshake,
  MapPin,
  Phone,
  MessageCircle,
  Clock3,
} from "lucide-react";

const branches = [
  {
    title: "Sonarpur Main Branch",
    phone: "+91 9038595902",
    address: "Sonarpur Station Road, Kamrabad, Rajpur Sonarpur, WB - 700150",
  },
  {
    title: "Sonarpur City Branch",
    phone: "+91 9123008337",
    address:
      "Ward No-31, Peyarabagan, Rajpur Sonarpur, WB - 700153",
  },
  {
    title: "Kalighat Branch",
    phone: "+91 8272982220",
    address:
      "25L, 1C Selimpur Road, Dhakuria, Garfa, Kolkata - 700031",
  },
  {
    title: "Mukundapur Branch",
    phone: "+91 8389998335",
    address:
      "4/43, Near Mukunda Bhawan, Chit Kalikapur, Mukundapur, Kolkata - 700099",
  },
];

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-slate-950 text-white">

      {/* Background */}

      <div className="absolute top-0 left-0 w-80 h-80 bg-cyan-500/10 blur-3xl rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-500/10 blur-3xl rounded-full"></div>

      <div className="relative max-w-7xl mx-auto px-6 py-20">

        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-10">

          {/* Company */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-6">

              <div className="w-14 h-14 rounded-full bg-cyan-600 flex items-center justify-center">
                <HeartHandshake size={26} />
              </div>

              <div>
                <h3 className="text-2xl font-bold">
                  A B Aya & Nurses Centre
                </h3>

                <p className="text-cyan-400 text-sm">
                  Trusted Home Care
                </p>
              </div>

            </div>

            <p className="text-slate-400 leading-8">
              We provide professional Aya, Nursing,
              Elder Care, Baby Care and Patient Care
              services across South Kolkata &
              Rajpur Sonarpur with compassionate,
              trained and experienced caregivers.
            </p>

          </motion.div>

          {/* Quick Links */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: .1 }}
          >

            <h3 className="text-xl font-bold mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4">

              <li>
                <a href="#home" className="text-slate-400 hover:text-cyan-400">
                  Home
                </a>
              </li>

              <li>
                <a href="#about" className="text-slate-400 hover:text-cyan-400">
                  About Us
                </a>
              </li>

              <li>
                <a href="#services" className="text-slate-400 hover:text-cyan-400">
                  Services
                </a>
              </li>

              <li>
                <a href="#branches" className="text-slate-400 hover:text-cyan-400">
                  Branches
                </a>
              </li>

              <li>
                <a href="#contact" className="text-slate-400 hover:text-cyan-400">
                  Contact
                </a>
              </li>

            </ul>

          </motion.div>

          {/* Branches */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: .2 }}
          >

            <h3 className="text-xl font-bold mb-6">
              Our Branches
            </h3>

            <div className="space-y-6">

              {branches.map((branch, index) => (

                <div key={index}>

                  <h4 className="font-semibold text-cyan-400 mb-2">
                    {branch.title}
                  </h4>

                  <div className="flex gap-2">

                    <MapPin
                      size={18}
                      className="text-cyan-400 mt-1 flex-shrink-0"
                    />

                    <div>

                      <p className="text-slate-400 text-sm leading-6">
                        {branch.address}
                      </p>

                      <a
                        href={`tel:${branch.phone.replace(/\s+/g, "")}`}
                        className="text-white hover:text-cyan-400 text-sm"
                      >
                        {branch.phone}
                      </a>

                    </div>

                  </div>

                </div>

              ))}

            </div>

          </motion.div>

          {/* Contact */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: .3 }}
          >

            <h3 className="text-xl font-bold mb-6">
              Contact
            </h3>

            <div className="space-y-5">

              <div className="flex gap-3">

                <Clock3
                  className="text-cyan-400 mt-1"
                  size={20}
                />

                <div>

                  <p className="font-semibold">
                    Working Hours
                  </p>

                  <p className="text-slate-400">
                    24 Hours × 7 Days
                  </p>

                </div>

              </div>

              <a
                href="tel:+919038595902"
                className="flex items-center gap-3 text-slate-300 hover:text-cyan-400"
              >
                <Phone size={20} />
                +91 90385 95902
              </a>

              <a
                href="https://wa.me/919038595902"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 bg-green-500 hover:bg-green-600 px-6 py-3 rounded-full font-semibold transition"
              >
                <MessageCircle size={18} />
                WhatsApp Now
              </a>

            </div>

          </motion.div>

        </div>

        {/* Bottom */}

        <div className="border-t border-slate-800 mt-16 pt-8 flex flex-col lg:flex-row justify-between items-center gap-5">

          <p className="text-slate-500 text-sm text-center lg:text-left">
            © {new Date().getFullYear()} A B Aya & Nurses Centre.
            All Rights Reserved.
          </p>

          <p className="text-cyan-400 text-sm text-center">
            ❤️ Compassionate Care • Professional Nurses • 24×7 Home Service
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;
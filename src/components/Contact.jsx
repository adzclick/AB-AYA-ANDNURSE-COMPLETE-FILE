import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  MessageCircle,
  Clock3,
  Sparkles,
  Building2,
} from "lucide-react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="py-28 bg-gradient-to-b from-cyan-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="px-5 py-2 rounded-full bg-cyan-100 text-cyan-700 font-semibold">
            Contact Us
          </span>

          <h2 className="mt-6 text-5xl lg:text-6xl font-bold text-slate-900">
            Get In Touch
            <span className="block text-cyan-600">
              Today
            </span>
          </h2>

          <p className="mt-5 text-lg text-slate-600 max-w-2xl mx-auto">
            Need a nurse, Aya, or patient caregiver? Contact us
            anytime and we'll arrange professional care at your doorstep.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="bg-white p-8 rounded-[30px] shadow-xl border border-cyan-100">

              {/* Address */}
              <div className="flex items-start gap-4 mb-8 group">
                

               <motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
  viewport={{ once: true }}
>

  <div className="flex items-center gap-3 mb-4">

    <motion.div
      whileHover={{
        rotate: 10,
        scale: 1.1,
      }}
      className="w-14 h-14 rounded-2xl bg-cyan-100 flex items-center justify-center"
    >
      <MapPin
        className="text-cyan-600"
        size={24}
      />
    </motion.div>

    <div>
      <h3 className="font-bold text-2xl text-slate-900">
        Our Locations
      </h3>

      <p className="text-cyan-600 font-medium">
        Visit Our Service Centres
      </p>
    </div>

  </div>


  <div className="space-y-5">

    {/* Address 1 */}
    <motion.div
      whileHover={{
        y: -4,
        scale: 1.02,
      }}
      className="bg-white border border-cyan-100 rounded-2xl p-5 shadow-md"
    >

      <div className="flex items-center gap-2 mb-2">

        <Building2
          size={18}
          className="text-cyan-600"
        />

        <h4 className="font-semibold text-slate-900">
          Sonarpur Branch
        </h4>

      </div>

      <p className="text-slate-600 leading-7">
        Dakshin Ghoshpara,<br />
        Near Sonarpur Station Rd,<br />
        Rajpur Sonarpur,<br />
        West Bengal – 700150
      </p>

    </motion.div>


    {/* Address 2 */}
    <motion.div
      whileHover={{
        y: -4,
        scale: 1.02,
      }}
      className="bg-white border border-green-100 rounded-2xl p-5 shadow-md"
    >

      <div className="flex items-center gap-2 mb-2">

        <Sparkles
          size={18}
          className="text-green-600"
        />

        <h4 className="font-semibold text-slate-900">
          Kolkata Branch
        </h4>

      </div>

      <p className="text-slate-600 leading-7">
        25L, 1C, Selimpur Road,<br />
        Dhakuria, Garfa,<br />
        Kolkata,<br />
        West Bengal – 700031
      </p>

    </motion.div>

  </div>

</motion.div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4 mb-8 group">
                <div className="w-14 h-14 rounded-2xl bg-cyan-100 flex items-center justify-center transition-all duration-300 group-hover:bg-cyan-600">
                  <Phone className="text-cyan-600 group-hover:text-white" />
                </div>

                <div>
                  <h3 className="font-bold text-xl text-slate-900">
                    Phone
                  </h3>

                  <a
                    href="tel:+919144633022"
                    className="text-slate-600 mt-2 block"
                  >
                    +91 91446 33022
                  </a>
                   <a
                    href="tel:+919144633022"
                    className="text-slate-600 mt-2 block"
                  >
                    +91 9123008337
                  </a>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex items-start gap-4 mb-8 group">
                <div className="w-14 h-14 rounded-2xl bg-cyan-100 flex items-center justify-center transition-all duration-300 group-hover:bg-green-500">
                  <MessageCircle className="text-cyan-600 group-hover:text-white" />
                </div>

                <div>
                  <h3 className="font-bold text-xl text-slate-900">
                    WhatsApp
                  </h3>

                  <p className="text-slate-600 mt-2">
                    Chat with us instantly
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4 group">
                <div className="w-14 h-14 rounded-2xl bg-cyan-100 flex items-center justify-center transition-all duration-300 group-hover:bg-cyan-600">
                  <Clock3 className="text-cyan-600 group-hover:text-white" />
                </div>

                <div>
                  <h3 className="font-bold text-xl text-slate-900">
                    Hours
                  </h3>

                  <p className="text-slate-600 mt-2">
                    Available 24/7 — Every Day
                  </p>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex flex-wrap gap-4 mt-10">

                <motion.a
                  whileHover={{
                    scale: 1.05,
                    y: -3,
                  }}
                  whileTap={{
                    scale: 0.95,
                  }}
                  href="tel:+919144633022"
                  className="bg-cyan-600 hover:bg-cyan-700 text-white px-7 py-4 rounded-full font-semibold flex items-center gap-2"
                >
                  <Phone size={18} />
                  Quick Call
                </motion.a>

                <motion.a
                  whileHover={{
                    scale: 1.05,
                    y: -3,
                  }}
                  whileTap={{
                    scale: 0.95,
                  }}
                  href="https://wa.me/919144633022"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-green-500 hover:bg-green-600 text-white px-7 py-4 rounded-full font-semibold flex items-center gap-2"
                >
                  <MessageCircle size={18} />
                  WhatsApp
                </motion.a>

              </div>

            </div>
          </motion.div>

          {/* RIGHT SIDE MAP */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{
              scale: 1.02,
            }}
          >
            <div className="overflow-hidden rounded-[30px] shadow-2xl border border-cyan-100">

              {/* Replace coordinates below */}
              <iframe
                title="Location Map"
                src="https://www.google.com/maps?q=22.4435,88.3915&z=15&output=embed"
                width="100%"
                height="550"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
import { motion } from "framer-motion";
import { PhoneCall, MessageCircle } from "lucide-react";

const NeedCareToday = () => {
  return (
    <section className="relative py-24 bg-gradient-to-r from-cyan-600 via-sky-600 to-cyan-700 overflow-hidden">

      {/* Background Blobs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-300/20 rounded-full blur-3xl"></div>


      <div className="relative max-w-5xl mx-auto px-6 text-center">

        <motion.span
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-block px-5 py-2 rounded-full bg-white/20 text-white font-semibold"
        >
          24/7 Home Care Support
        </motion.span>


        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mt-6 text-4xl lg:text-6xl font-bold text-white leading-tight"
        >
          Need a Nurse or Aya
          <span className="block text-cyan-100">
            Today?
          </span>
        </motion.h2>


        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-6 text-lg text-cyan-50 max-w-2xl mx-auto"
        >
          Our team is ready to help. One call is all it takes
          to get trusted nursing and caregiver support at home.
        </motion.p>


        {/* Buttons */}
        <motion.div
          className="mt-10 flex flex-col sm:flex-row justify-center gap-5"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >

          {/* Call Now */}
          <motion.a
            href="tel:9144633022"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-white text-cyan-700 font-bold text-lg shadow-xl"
          >
            <PhoneCall size={22} />
            Call Now
         
          </motion.a>


          {/* WhatsApp Now */}
          <motion.a
            href="https://wa.me/919144633022"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-green-500 text-white font-bold text-lg shadow-xl"
          >
            <MessageCircle size={22} />
            WhatsApp Now
         
          </motion.a>

        </motion.div>


        {/* Floating Phone Icon */}
        <motion.div
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 3,
          }}
          className="mt-14 mx-auto w-20 h-20 rounded-full bg-white/20 flex items-center justify-center"
        >
          <PhoneCall size={38} className="text-white" />
        </motion.div>


      </div>
    </section>
  );
};

export default NeedCareToday;
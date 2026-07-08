import { motion } from "framer-motion";
import {
  PhoneCall,
  ClipboardList,
  HeartHandshake,
} from "lucide-react";

const HowItWorks = () => {
  return (
    <section
      id="how-it-works"
      className="relative py-28 bg-gradient-to-b from-cyan-50 to-white overflow-hidden"
    >
      {/* Background Blobs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-200/30 rounded-full blur-3xl"></div>

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-sky-200/30 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span className="px-5 py-2 rounded-full bg-cyan-100 text-cyan-700 font-semibold">
            How It Works
          </span>

          <h2 className="mt-6 text-5xl lg:text-6xl font-bold text-slate-900">
            Get Care In
            <span className="block text-cyan-600">
              3 Simple Steps
            </span>
          </h2>

          <p className="mt-5 text-lg text-slate-600 max-w-2xl mx-auto">
            Fast, simple and hassle-free healthcare support
            delivered directly to your home.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative grid lg:grid-cols-3 gap-10">

          {/* Connection Line */}
          <div className="hidden lg:block absolute top-24 left-[18%] w-[64%] h-1 bg-gradient-to-r from-cyan-200 via-cyan-400 to-cyan-200"></div>

          {/* Step 1 */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{
              y: -12,
            }}
            className="relative bg-white rounded-[32px] p-10 shadow-xl border border-slate-100 text-center"
          >
            <motion.div
              animate={{
                rotate: [0, 8, -8, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 4,
              }}
              className="mx-auto w-20 h-20 rounded-full bg-cyan-100 flex items-center justify-center text-cyan-600"
            >
              <PhoneCall size={36} />
            </motion.div>

            <span className="inline-block mt-6 text-sm font-bold text-cyan-600">
              STEP 01
            </span>

            <h3 className="mt-3 text-2xl font-bold text-slate-900">
              Call or WhatsApp
            </h3>

            <p className="mt-4 text-slate-600 leading-relaxed">
              Reach out anytime — we're available 24/7
              for enquiries and immediate assistance.
            </p>
          </motion.div>

          {/* Step 2 */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{
              scale: 1.04,
            }}
            className="relative bg-cyan-600 text-white rounded-[32px] p-10 shadow-2xl text-center"
          >
            <motion.div
              animate={{
                scale: [1, 1.15, 1],
              }}
              transition={{
                repeat: Infinity,
                duration: 2.5,
              }}
              className="mx-auto w-20 h-20 rounded-full bg-white text-cyan-600 flex items-center justify-center"
            >
              <ClipboardList size={36} />
            </motion.div>

            <span className="inline-block mt-6 text-sm font-bold text-cyan-100">
              STEP 02
            </span>

            <h3 className="mt-3 text-2xl font-bold">
              Discuss Requirements
            </h3>

            <p className="mt-4 text-cyan-50 leading-relaxed">
              We understand the patient's condition
              and recommend the most suitable care plan.
            </p>
          </motion.div>

          {/* Step 3 */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{
              rotate: 1,
              y: -12,
            }}
            className="relative bg-white rounded-[32px] p-10 shadow-xl border border-slate-100 text-center"
          >
            <motion.div
              animate={{
                y: [0, -8, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 3,
              }}
              className="mx-auto w-20 h-20 rounded-full bg-cyan-100 flex items-center justify-center text-cyan-600"
            >
              <HeartHandshake size={36} />
            </motion.div>

            <span className="inline-block mt-6 text-sm font-bold text-cyan-600">
              STEP 03
            </span>

            <h3 className="mt-3 text-2xl font-bold text-slate-900">
              Get Service At Home
            </h3>

            <p className="mt-4 text-slate-600 leading-relaxed">
              Our trained caregivers arrive promptly
              and begin compassionate home care.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
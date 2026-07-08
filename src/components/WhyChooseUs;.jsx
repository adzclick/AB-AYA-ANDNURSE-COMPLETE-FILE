import { motion } from "framer-motion";
import {
  ShieldCheck,
  HeartHandshake,
  IndianRupee,
  Zap,
  MapPin,
  UserRoundCheck,
} from "lucide-react";

const WhyChooseUs = () => {
  return (
    <section
      id="why-us"
      className="relative py-28 bg-gradient-to-b from-white to-cyan-50 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-20 left-0 w-72 h-72 bg-cyan-200/30 blur-3xl rounded-full"></div>

      <div className="absolute bottom-20 right-0 w-72 h-72 bg-blue-200/30 blur-3xl rounded-full"></div>

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="px-5 py-2 rounded-full bg-cyan-100 text-cyan-700 font-semibold">
            Why Choose Us
          </span>

          <h2 className="mt-6 text-5xl lg:text-6xl font-bold text-slate-900">
            The Care Your
            <span className="block text-cyan-600">
              Family Deserves
            </span>
          </h2>

          <p className="mt-5 text-lg text-slate-600 max-w-2xl mx-auto">
            Professional caregivers, compassionate service, and trusted
            healthcare support right at your doorstep.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {/* Card 1 */}
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -10, scale: 1.03 }}
            transition={{ duration: 0.5 }}
            className="group bg-white rounded-3xl p-8 shadow-lg border border-slate-100 hover:border-cyan-300"
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
            >
              <ShieldCheck size={50} className="text-cyan-600" />
            </motion.div>

            <h3 className="text-2xl font-bold mt-5">
              Experienced Staff
            </h3>

            <p className="text-slate-600 mt-3">
              Verified and professionally trained caregivers for reliable support.
            </p>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -10, scale: 1.03 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="group bg-white rounded-3xl p-8 shadow-lg border border-slate-100 hover:border-cyan-300"
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
            >
              <HeartHandshake size={50} className="text-cyan-600" />
            </motion.div>

            <h3 className="text-2xl font-bold mt-5">
              Trusted Service
            </h3>

            <p className="text-slate-600 mt-3">
              Hundreds of satisfied families trust our compassionate care.
            </p>
          </motion.div>

          {/* Card 3 */}
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -10, scale: 1.03 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="group bg-white rounded-3xl p-8 shadow-lg border border-slate-100 hover:border-cyan-300"
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <IndianRupee size={50} className="text-cyan-600" />
            </motion.div>

            <h3 className="text-2xl font-bold mt-5">
              Affordable Pricing
            </h3>

            <p className="text-slate-600 mt-3">
              Transparent pricing with no hidden costs or surprises.
            </p>
          </motion.div>

          {/* Card 4 */}
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -10, scale: 1.03 }}
            transition={{ duration: 0.5 }}
            className="group bg-white rounded-3xl p-8 shadow-lg border border-slate-100 hover:border-cyan-300"
          >
            <motion.div
              animate={{ x: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <Zap size={50} className="text-cyan-600" />
            </motion.div>

            <h3 className="text-2xl font-bold mt-5">
              Quick Response
            </h3>

            <p className="text-slate-600 mt-3">
              Same-day deployment available for urgent healthcare needs.
            </p>
          </motion.div>

          {/* Card 5 */}
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -10, scale: 1.03 }}
            transition={{ duration: 0.5 }}
            className="group bg-white rounded-3xl p-8 shadow-lg border border-slate-100 hover:border-cyan-300"
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
            >
              <MapPin size={50} className="text-cyan-600" />
            </motion.div>

            <h3 className="text-2xl font-bold mt-5">
              Local & Reliable
            </h3>

            <p className="text-slate-600 mt-3">
              Based in Sonarpur and serving nearby communities with care.
            </p>
          </motion.div>

          {/* Card 6 */}
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -10, scale: 1.03 }}
            transition={{ duration: 0.5 }}
            className="group bg-white rounded-3xl p-8 shadow-lg border border-slate-100 hover:border-cyan-300"
          >
            <motion.div
              animate={{ rotate: [0, 8, 0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
            >
              <UserRoundCheck size={50} className="text-cyan-600" />
            </motion.div>

            <h3 className="text-2xl font-bold mt-5">
              Personalised Care
            </h3>

            <p className="text-slate-600 mt-3">
              Care plans tailored to every patient's unique requirements.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
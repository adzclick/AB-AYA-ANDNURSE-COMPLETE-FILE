import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const Testimonials = () => {
  return (
    <section
      id="testimonials"
      className="relative py-28 bg-gradient-to-b from-white to-cyan-50 overflow-hidden"
    >
      {/* Background Blur */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-200/30 blur-3xl rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-sky-200/30 blur-3xl rounded-full"></div>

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
            Testimonials
          </span>

          <h2 className="mt-6 text-5xl lg:text-6xl font-bold text-slate-900">
            Loved By Families
            <span className="block text-cyan-600">
              Across Sonarpur
            </span>
          </h2>

          <p className="mt-5 text-lg text-slate-600 max-w-2xl mx-auto">
            Hear what families say about our trusted nursing,
            Aya and patient care services.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid lg:grid-cols-3 gap-8">

          {/* Card 1 */}
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{
              y: -15,
              rotate: -1,
            }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-[30px] shadow-xl border border-slate-100 relative overflow-hidden"
          >
            <Quote
              size={70}
              className="absolute top-4 right-4 text-cyan-100"
            />

            <div className="flex gap-1 text-yellow-400 mb-5">
              <Star fill="currentColor" />
              <Star fill="currentColor" />
              <Star fill="currentColor" />
              <Star fill="currentColor" />
              <Star fill="currentColor" />
            </div>

            <p className="text-slate-600 leading-relaxed text-lg">
              "The nurse from A B Aya Centre took wonderful care
              of my father after his surgery. Punctual, kind
              and very professional."
            </p>

            <div className="mt-8">
              <h4 className="font-bold text-xl">
                Riya Sen
              </h4>

              <p className="text-slate-500">
                Daughter of Patient
              </p>
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            whileHover={{
              scale: 1.05,
            }}
            viewport={{ once: true }}
            className="bg-cyan-600 text-white p-8 rounded-[30px] shadow-2xl relative overflow-hidden"
          >
            <Quote
              size={70}
              className="absolute top-4 right-4 text-cyan-400"
            />

            <div className="flex gap-1 mb-5">
              <Star fill="currentColor" />
              <Star fill="currentColor" />
              <Star fill="currentColor" />
              <Star fill="currentColor" />
              <Star fill="currentColor" />
            </div>

            <p className="leading-relaxed text-lg">
              "We needed an Aya for my grandmother urgently
              and they arranged one the same day. Truly
              reliable local service."
            </p>

            <div className="mt-8">
              <h4 className="font-bold text-xl">
                Anirban Das
              </h4>

              <p className="text-cyan-100">
                Family Member
              </p>
            </div>
          </motion.div>

          {/* Card 3 */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            whileHover={{
              y: -15,
              rotate: 1,
            }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-[30px] shadow-xl border border-slate-100 relative overflow-hidden"
          >
            <Quote
              size={70}
              className="absolute top-4 right-4 text-cyan-100"
            />

            <div className="flex gap-1 text-yellow-400 mb-5">
              <Star fill="currentColor" />
              <Star fill="currentColor" />
              <Star fill="currentColor" />
              <Star fill="currentColor" />
              <Star fill="currentColor" />
            </div>

            <p className="text-slate-600 leading-relaxed text-lg">
              "Affordable, caring and trustworthy. Highly
              recommended for anyone in Sonarpur looking
              for home nursing."
            </p>

            <div className="mt-8">
              <h4 className="font-bold text-xl">
                Soma Roy
              </h4>

              <p className="text-slate-500">
                Patient's Son
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Testimonials;
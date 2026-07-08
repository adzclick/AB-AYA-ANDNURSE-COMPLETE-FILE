import { motion } from "framer-motion";
import {
  HeartHandshake,
  Users,
  Award,
  Clock,
} from "lucide-react";

const AboutUs = () => {
  const stats = [
    {
      icon: Award,
      number: "10+",
      title: "Years Experience",
    },
    {
      icon: Users,
      number: "500+",
      title: "Happy Families",
    },
    {
      icon: HeartHandshake,
      number: "50+",
      title: "Trained Staff",
    },
    {
      icon: Clock,
      number: "24/7",
      title: "Availability",
    },
  ];

  return (
    <section
      id="about"
      className="relative py-28 bg-gradient-to-b from-white to-cyan-50 overflow-hidden"
    >

      {/* Background Blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-200/30 rounded-full blur-3xl"></div>

      <div className="absolute bottom-0 left-0 w-96 h-96 bg-sky-200/30 rounded-full blur-3xl"></div>


      <div className="relative max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-16 items-center">


          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >

            <span className="px-5 py-2 rounded-full bg-cyan-100 text-cyan-700 font-semibold">
              About Us
            </span>


            <h2 className="mt-6 text-4xl lg:text-6xl font-bold text-slate-900 leading-tight">
              Compassionate Care,
              <span className="block text-cyan-600">
                Right At Home
              </span>
            </h2>


            <p className="mt-6 text-lg text-slate-600 leading-relaxed">
              A B Aya & Nurses Centre is a trusted local healthcare service
              based in Dakshin Ghoshpara, Rajpur Sonarpur. We provide trained
              nurses, Ayas, and patient caregivers who deliver warm, reliable
              and professional support to families across the Sonarpur area.
            </p>


            <p className="mt-5 text-lg text-slate-600 leading-relaxed">
              With years of experience, we believe every patient deserves
              dignity, comfort and attentive care — without ever leaving the
              comfort of home.
            </p>


          </motion.div>



          {/* Right Stats */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid sm:grid-cols-2 gap-6"
          >

            {stats.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={index}
                  whileHover={{
                    y: -10,
                    scale: 1.03,
                  }}
                  className="bg-white rounded-[32px] p-8 shadow-xl border border-slate-100 text-center"
                >

                  <motion.div
                    animate={{
                      y: [0, -8, 0],
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 3 + index,
                    }}
                    className="mx-auto w-16 h-16 rounded-full bg-cyan-100 flex items-center justify-center text-cyan-600"
                  >
                    <Icon size={32} />
                  </motion.div>


                  <h3 className="mt-5 text-4xl font-bold text-slate-900">
                    {item.number}
                  </h3>


                  <p className="mt-2 text-slate-600 font-medium">
                    {item.title}
                  </p>

                </motion.div>
              );
            })}

          </motion.div>


        </div>

      </div>

    </section>
  );
};

export default AboutUs;
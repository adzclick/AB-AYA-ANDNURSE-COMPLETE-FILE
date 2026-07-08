import { motion } from "framer-motion";
import {
  HeartPulse,
  UserRound,
  Users,
  Bed,
  Stethoscope,
  ShieldPlus,
} from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: HeartPulse,
      title: "Home Nursing Care",
      description:
        "Skilled nurses for medication, injections, dressings & vitals monitoring.",
    },
    {
      icon: UserRound,
      title: "Aya Service",
      description:
        "Caring Ayas for daily assistance, hygiene, feeding and companionship.",
    },
    {
      icon: Users,
      title: "Elderly Care",
      description:
        "Dedicated support for senior citizens with mobility and emotional care.",
    },
    {
      icon: Bed,
      title: "Patient Assistance",
      description:
        "Personalised care plans for bedridden and chronically ill patients.",
    },
    {
      icon: Stethoscope,
      title: "Post-Surgery Care",
      description:
        "Recovery support after surgery with wound care and physiotherapy aid.",
    },
    {
      icon: ShieldPlus,
      title: "24/7 Support",
      description:
        "Round-the-clock attendants for emergencies and long-term needs.",
    },
  ];

  return (
    <section
      id="services"
      className="relative py-24 bg-slate-50 overflow-hidden scroll-mt-24"
    >

      {/* Background Blobs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-200/30 rounded-full blur-3xl"></div>

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-sky-200/30 rounded-full blur-3xl"></div>


      <div className="relative max-w-7xl mx-auto px-6">


        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >

          <span className="px-5 py-2 rounded-full bg-cyan-100 text-cyan-700 font-semibold">
            Our Services
          </span>


          <h2 className="mt-6 text-5xl lg:text-6xl font-bold text-slate-900">
            Professional Care
            <span className="block text-cyan-600">
              At Your Home
            </span>
          </h2>


          <p className="mt-5 text-lg text-slate-600 max-w-2xl mx-auto">
            Care tailored to every need with trained nurses,
            Ayas and professional caregivers.
          </p>

        </motion.div>



        {/* Services Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">


          {services.map((service, index) => {

            const Icon = service.icon;

            return (

              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  y: 50,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                whileHover={{
                  y: -10,
                  scale: 1.03,
                }}
                className="bg-white p-8 rounded-[32px] shadow-xl border border-slate-100"
              >


                <motion.div
                  animate={{
                    y: [0, -8, 0],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 3 + index,
                  }}
                  className="w-16 h-16 rounded-2xl bg-cyan-100 flex items-center justify-center text-cyan-600 mb-6"
                >

                  <Icon size={38} />

                </motion.div>



                <h3 className="text-2xl font-bold text-slate-900 mb-3">
                  {service.title}
                </h3>


                <p className="text-slate-600 leading-relaxed">
                  {service.description}
                </p>


              </motion.div>

            );
          })}


        </div>


      </div>

    </section>
  );
};


export default Services;
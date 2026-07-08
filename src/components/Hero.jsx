import { motion } from "framer-motion";
import {
  Clock3,
  HeartHandshake,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen bg-gradient-to-r from-cyan-50 via-cyan-100 to-green-50 flex items-center pt-24"
    >

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">


        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-sm border text-sm text-cyan-700 mb-6">
            <HeartHandshake size={14} />
            Trusted in Sonarpur since years
          </div>


          <h1 className="text-5xl lg:text-7xl font-bold leading-tight text-slate-900">
            Trusted Home Nursing &
            <span className="block text-cyan-600">
              Patient Care Services
            </span>
          </h1>


          <p className="mt-6 text-lg text-slate-600 max-w-xl">
            Professional Aya & Nurses available at your doorstep —
            compassionate care for elderly, post-surgery and bedridden
            patients.
          </p>



          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-8">


            {/* Call Button */}
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="tel:9144633022"
              className="bg-cyan-600 text-white px-7 py-4 rounded-full flex items-center gap-2 font-semibold shadow-lg"
            >

              <Phone size={18} />

              <div className="flex flex-col leading-tight">
                <span>
                  Call Now
                </span>

               
              </div>

            </motion.a>



            {/* WhatsApp Button */}
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://wa.me/919144633022"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 text-white px-7 py-4 rounded-full flex items-center gap-2 font-semibold shadow-lg"
            >

              <MessageCircle size={18} />

              <div className="flex flex-col leading-tight">
                <span>
                  WhatsApp Now
                </span>

              
              </div>

            </motion.a>


          </div>




          {/* Features */}
          <div className="flex gap-8 mt-10 text-slate-600">

            <div className="flex items-center gap-2">
              <ShieldCheck size={18} className="text-green-500" />
              Verified Staff
            </div>


            <div className="flex items-center gap-2">
              <Clock3 size={18} className="text-green-500" />
              24/7 Support
            </div>

          </div>


        </motion.div>




        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          className="relative"
        >


          <motion.div
            whileHover={{
              scale: 1.03,
              y: -5,
            }}
            transition={{
              duration: 0.4,
            }}
            className="overflow-hidden rounded-[30px] shadow-2xl"
          >

            <motion.img
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.6 }}
              src="https://health-support-hero.lovable.app/assets/hero-nurse-CBZjNP1R.jpg"
              alt="Nurse Care"
              className="w-full h-full object-cover"
            />

          </motion.div>




          {/* Floating Card */}
          <motion.div
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 3,
            }}
            className="absolute -bottom-6 left-0 bg-white rounded-3xl px-6 py-4 shadow-xl"
          >

            <div className="flex items-center gap-3">

              <div className="bg-cyan-100 p-3 rounded-full">
                <HeartHandshake
                  className="text-cyan-600"
                  size={20}
                />
              </div>


              <div>
                <h3 className="font-bold text-lg">
                  500+ Families
                </h3>

                <p className="text-sm text-slate-500">
                  trust our care
                </p>
              </div>

            </div>

          </motion.div>


        </motion.div>


      </div>

    </section>
  );
};

export default Hero;
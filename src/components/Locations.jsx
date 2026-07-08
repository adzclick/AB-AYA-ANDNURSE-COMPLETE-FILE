import { MapPin } from "lucide-react";
import { motion } from "framer-motion";

const Locations = () => {
return ( 
<section id="branches" className="py-24 bg-slate-50"> <div className="max-w-7xl mx-auto px-6">


    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="text-center mb-16"
    >
      <span className="inline-block px-4 py-2 rounded-full bg-cyan-100 text-cyan-700 font-medium mb-4">
        Our Branches
      </span>

      <h2 className="text-4xl lg:text-5xl font-bold text-slate-900">
        Serving Families Across
        <span className="block text-cyan-600">
          South Kolkata & Sonarpur
        </span>
      </h2>

      <p className="mt-5 text-slate-600 max-w-3xl mx-auto">
        We proudly provide professional Aya, Nursing and Patient Care
        services from our two service locations.
      </p>
    </motion.div>

    <div className="grid md:grid-cols-2 gap-8">

      {/* Sonarpur */}
      <motion.div
        whileHover={{ y: -5 }}
        className="bg-white rounded-3xl shadow-xl p-8 border border-cyan-100"
      >
        <div className="flex items-center gap-3 mb-5">
          <div className="w-14 h-14 rounded-full bg-cyan-100 flex items-center justify-center">
            <MapPin className="text-cyan-600" />
          </div>

          <div>
            <h3 className="text-2xl font-bold">
              Sonarpur Branch
            </h3>

            <p className="text-cyan-600">
              Main Service Centre
            </p>
          </div>
        </div>

        <p className="text-slate-600 leading-8">
          Ward No -31,<br />
          Village -Peyarabagan,<br />
          Plot No-434,opossite joy Dev Sen Smiriti Pathagar,<br />
          Rajpur Sonarpur,<br />
          West Bengal – 700153 <br />
          Mob- 9123008337
        </p>
      </motion.div>

      {/* Kalighat */}
      <motion.div
        whileHover={{ y: -5 }}
        className="bg-white rounded-3xl shadow-xl p-8 border border-green-100"
      >
        <div className="flex items-center gap-3 mb-5">
          <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center">
            <MapPin className="text-green-600" />
          </div>

          <div>
            <h3 className="text-2xl font-bold">
              Kalighat Branch
            </h3>

            <p className="text-green-600">
              City Service Centre
            </p>
          </div>
        </div>

        <p className="text-slate-600 leading-8">
          25L, 1C, Selimpur Road,<br />
         Dhakuria,Garfa,<br />
         Kolkata,<br />
          West Bengal – 700031 <br />
         Mob- 9144633022
        </p>
      </motion.div>

    </div>

    <div className="mt-12 bg-cyan-600 rounded-3xl text-white p-8 text-center">
      <h3 className="text-2xl font-bold mb-3">
        Service Coverage Area
      </h3>

      <p className="text-lg">
        Sonarpur • Rajpur • Garia • Narendrapur • Jadavpur • Kalighat •
        Tollygunge • Kasba • Mukundapur • Ballygunge • South Kolkata
      </p>
    </div>

  </div>
</section>

);
};

export default Locations;

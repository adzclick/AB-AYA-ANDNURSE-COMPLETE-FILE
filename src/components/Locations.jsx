import { MapPin, Phone } from "lucide-react";
import { motion } from "framer-motion";

const Locations = () => {
  const branches = [
    {
      title: "Sonarpur Branch",
      subtitle: "Main Service Centre",
      phone: "+91 9038595902",
      phoneLink: "tel:+919038595902",
      color: "from-indigo-500 to-violet-600",
      text: "text-indigo-600",
      address: [
        " Sonarpur Station Rd",
        "Kamrabad",
        "Narendrapur",
        " Rajpur Sonarpur",
        " West Bengal 700150"
      ],
    },
    {
      title: "Sonarpur Branch",
      subtitle: "City Service Centre",
      phone: "+91 9123008337",
      phoneLink: "tel:+919123008337",
      color: "from-cyan-500 to-blue-600",
      text: "text-cyan-600",
      address: [
        "Ward No - 31",
        "Village - Peyarabagan",
        "Plot No - 434",
        "Opposite Joy Dev Sen Smiriti Pathagar",
        "Rajpur Sonarpur",
        "West Bengal - 700153",
      ],
    },
    {
      title: "Kalighat Branch",
      subtitle: "City Service Centre",
      phone: "+91 8272982220",
      phoneLink: "tel:+919144633022",
      color: "from-emerald-500 to-green-600",
      text: "text-green-600",
      address: [
        "25L, 1C, Selimpur Road",
        "Dhakuria, Garfa",
        "Kolkata",
        "West Bengal - 700031",
      ],
    },
    {
      title: "Mukundapur Branch",
      subtitle: "City Service Centre",
      phone: "+91 8389998335",
      phoneLink: "tel:+919123008337",
      color: "from-amber-500 to-orange-600",
      text: "text-amber-600",
      address: [
        "4/43, Near Mukunda Bhawan",
        "Chit Kalikapur",
        "Mukundapur",
        "Kolkata",
        "West Bengal - 700099",
      ],
    },

  ];

  return (
    <section
      id="branches"
      className="py-24 bg-gradient-to-b from-slate-50 via-white to-slate-100"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center px-5 py-2 rounded-full bg-cyan-100 text-cyan-700 font-semibold">
            📍 Our Branches
          </span>

          <h2 className="mt-5 text-4xl lg:text-5xl font-bold text-slate-900">
            Serving Families Across
            <span className="block text-cyan-600">
              South Kolkata & Sonarpur
            </span>
          </h2>

          <p className="mt-5 text-slate-600 max-w-3xl mx-auto text-lg leading-8">
            We proudly provide trusted Aya, Nursing and Patient Care
            services from our dedicated service centres.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {branches.map((branch, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{
                y: -8,
                scale: 1.02,
              }}
              transition={{ duration: 0.35 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl border border-slate-200 flex flex-col h-full"
            >
              {/* Header */}
              <div
                className={`bg-gradient-to-r ${branch.color} p-6 text-white`}
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
                    <MapPin size={28} />
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold">
                      {branch.title}
                    </h3>

                    <p className="text-white/90">
                      {branch.subtitle}
                    </p>
                  </div>
                </div>
              </div>

              {/* Address */}
              <div className="p-6 flex-1">
                <div className="space-y-2 text-slate-600 leading-7">
                  {branch.address.map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="border-t bg-slate-50 px-6 py-5">
                <a
                  href={branch.phoneLink}
                  className={`flex items-center gap-2 font-semibold ${branch.text} hover:opacity-80 transition`}
                >
                  <Phone size={18} />
                  {branch.phone}
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Coverage */}
        <div className="mt-16 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-3xl text-white p-10 text-center shadow-xl">
          <h3 className="text-3xl font-bold mb-4">
            Service Coverage Area
          </h3>

          <p className="text-lg leading-8 opacity-95">
            Sonarpur • Rajpur • Garia • Narendrapur • Jadavpur •
            Kalighat • Tollygunge • Kasba • Mukundapur • Ballygunge •
            South Kolkata
          </p>
        </div>
      </div>
    </section>
  );
};

export default Locations;
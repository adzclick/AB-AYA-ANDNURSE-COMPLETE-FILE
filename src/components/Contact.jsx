import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Clock3,
} from "lucide-react";

const Contact = () => {
  const branches = [
    {
      title: "Sonarpur Branch",
      subtitle: "Main Service Centre",
      phone: "+91 9038595902",
      phoneLink: "tel:+919038595902",
      color: "from-indigo-500 to-violet-600",
      text: "text-indigo-600",
      address: [
        "Sonarpur Station Road",
        "Kamrabad",
        "Narendrapur",
        "Rajpur Sonarpur",
        "West Bengal - 700150",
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
      phoneLink: "tel:+918272982220",
      color: "from-emerald-500 to-green-600",
      text: "text-green-600",
      address: [
        "25L, 1C, Selimpur Road",
        "Dhakuria, Garfa",
        "Kolkata",
        "West Bengal - 700031",
      ],
    },
  ];

  return (
    <section
      id="contact"
      className="py-24 bg-gradient-to-b from-cyan-50 via-white to-slate-50"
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
          <span className="inline-flex px-5 py-2 rounded-full bg-cyan-100 text-cyan-700 font-semibold">
            Contact Us
          </span>

          <h2 className="mt-5 text-4xl lg:text-5xl font-bold text-slate-900">
            Get In Touch
            <span className="block text-cyan-600">
              We're Here To Help
            </span>
          </h2>

          <p className="mt-5 text-slate-600 max-w-3xl mx-auto">
            Need professional Aya, Nursing or Patient Care services?
            Contact any of our branches for quick assistance.
          </p>
        </motion.div>

       {/* Contact Info */}
<div className="grid md:grid-cols-2 gap-5 mb-10">
  <div className="bg-white rounded-3xl shadow-lg border border-cyan-100 p-6">
    <div className="w-14 h-14 rounded-2xl bg-cyan-100 flex items-center justify-center mb-4">
      <Phone className="text-cyan-600" />
    </div>

    <h3 className="font-bold text-xl mb-3">
      Call Us
    </h3>

    <a
      href="tel:+919038595902"
      className="block hover:text-cyan-600"
    >
      +91 9038595902
    </a>

    <a
      href="tel:+919123008337"
      className="block mt-2 hover:text-cyan-600"
    >
      +91 9123008337
    </a>

    <a
      href="tel:+918272982220"
      className="block mt-2 hover:text-cyan-600"
    >
      +91 8272982220
    </a>
  </div>

  <div className="bg-white rounded-3xl shadow-lg border border-cyan-100 p-6">
    <div className="w-14 h-14 rounded-2xl bg-cyan-100 flex items-center justify-center mb-4">
      <Clock3 className="text-cyan-600" />
    </div>

    <h3 className="font-bold text-xl mb-3">
      Working Hours
    </h3>

    <p className="text-slate-600">
      Open 24 Hours
    </p>

    <p className="text-slate-500 mt-2">
      7 Days a Week
    </p>
  </div>
</div>

{/* Branch + Map */}
<div className="space-y-8">

  {/* Branch 1 */}
  <motion.div
    whileHover={{ y: -4 }}
    className="grid lg:grid-cols-2 gap-6 items-stretch"
  >

    <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">

      <div className="bg-gradient-to-r from-indigo-500 to-violet-600 p-5 text-white">
        <div className="flex items-center gap-4">

          <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
            <MapPin size={24} />
          </div>

          <div>
            <h3 className="font-bold text-xl">
              Sonarpur Branch
            </h3>

            <p className="text-white/80">
              Main Service Centre
            </p>
          </div>

        </div>
      </div>

      <div className="p-6">

        <div className="space-y-1 text-slate-600 leading-7">

          <p>Sonarpur Station Road</p>
          <p>Kamrabad</p>
          <p>Narendrapur</p>
          <p>Rajpur Sonarpur</p>
          <p>West Bengal - 700150</p>

        </div>

        <a
          href="tel:+919038595902"
          className="inline-flex items-center gap-2 mt-5 font-semibold text-indigo-600"
        >
          <Phone size={18} />
          +91 9038595902
        </a>

      </div>

    </div>

    <div className="rounded-3xl overflow-hidden shadow-xl border border-indigo-200">
      <iframe
        title="Main Branch"
        src="https://www.google.com/maps?q=Sonarpur+Station+Road+Narendrapur+700150&output=embed"
        width="100%"
        height="100%"
        className="min-h-[320px]"
        loading="lazy"
        style={{ border: 0 }}
      />
    </div>

  </motion.div>

  {/* Branch 2 */}
  <motion.div
    whileHover={{ y: -4 }}
    className="grid lg:grid-cols-2 gap-6 items-stretch"
  >

    <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">

      <div className="bg-gradient-to-r from-cyan-500 to-blue-600 p-5 text-white">
        <div className="flex items-center gap-4">

          <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
            <MapPin size={24} />
          </div>

          <div>
            <h3 className="font-bold text-xl">
              Sonarpur Branch
            </h3>

            <p className="text-white/80">
              City Service Centre
            </p>
          </div>

        </div>
      </div>

      <div className="p-6">

        <div className="space-y-1 text-slate-600 leading-7">

          <p>Ward No - 31</p>
          <p>Village - Peyarabagan</p>
          <p>Plot No - 434</p>
          <p>Opp. Joy Dev Sen Smiriti Pathagar</p>
          <p>Rajpur Sonarpur</p>
          <p>West Bengal - 700153</p>

        </div>

        <a
          href="tel:+919123008337"
          className="inline-flex items-center gap-2 mt-5 font-semibold text-cyan-600"
        >
          <Phone size={18} />
          +91 9123008337
        </a>

      </div>

    </div>

    <div className="rounded-3xl overflow-hidden shadow-xl border border-cyan-200">
      <iframe
        title="City Branch"
        src="https://www.google.com/maps?q=Peyarabagan+Rajpur+Sonarpur+700153&output=embed"
        width="100%"
        height="100%"
        className="min-h-[320px]"
        loading="lazy"
        style={{ border: 0 }}
      />
    </div>

  </motion.div>

  {/* Branch 3 */}
  <motion.div
    whileHover={{ y: -4 }}
    className="grid lg:grid-cols-2 gap-6 items-stretch"
  >

    <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">

      <div className="bg-gradient-to-r from-emerald-500 to-green-600 p-5 text-white">
        <div className="flex items-center gap-4">

          <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
            <MapPin size={24} />
          </div>

          <div>
            <h3 className="font-bold text-xl">
              Kalighat Branch
            </h3>

            <p className="text-white/80">
              City Service Centre
            </p>
          </div>

        </div>
      </div>

      <div className="p-6">

        <div className="space-y-1 text-slate-600 leading-7">

          <p>25L, 1C, Selimpur Road</p>
          <p>Dhakuria, Garfa</p>
          <p>Kolkata</p>
          <p>West Bengal - 700031</p>

        </div>

        <a
          href="tel:+918272982220"
          className="inline-flex items-center gap-2 mt-5 font-semibold text-emerald-600"
        >
          <Phone size={18} />
          +91 8272982220
        </a>

      </div>

    </div>

    <div className="rounded-3xl overflow-hidden shadow-xl border border-emerald-200">
      <iframe
        title="Kalighat"
        src="https://www.google.com/maps?q=25L+1C+Selimpur+Road+Kolkata+700031&output=embed"
        width="100%"
        height="100%"
        className="min-h-[320px]"
        loading="lazy"
        style={{ border: 0 }}
      />
    </div>

  </motion.div>
 {/* Branch 4 */}
  <motion.div
    whileHover={{ y: -4 }}
    className="grid lg:grid-cols-2 gap-6 items-stretch"
  >

    <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">

      <div className="bg-gradient-to-r from-cyan-500 to-blue-600 p-5 text-white">
        <div className="flex items-center gap-4">

          <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
            <MapPin size={24} />
          </div>

          <div>
            <h3 className="font-bold text-xl">
              Mukundapur Branch
            </h3>

            <p className="text-white/80">
              City Service Centre
            </p>
          </div>

        </div>
      </div>

      <div className="p-6">

        <div className="space-y-1 text-slate-600 leading-7">

         address: [
        4/43, Near Mukunda Bhawan,
        Chit Kalikapur,
        Mukundapur,
        Kolkata,
        West Bengal - 700099,
      ],

        </div>

        <a
          href="tel:+918389998335"
          className="inline-flex items-center gap-2 mt-5 font-semibold text-cyan-600"
        >
          <Phone size={18} />
          +91 8389998335
        </a>

      </div>

    </div>

    <div className="rounded-3xl overflow-hidden shadow-xl border border-cyan-200">
      <iframe
        title="City Branch"
        src="https://www.google.com/maps?q=Peyarabagan+Rajpur+Sonarpur+700153&output=embed"
        width="100%"
        height="100%"
        className="min-h-[320px]"
        loading="lazy"
        style={{ border: 0 }}
      />
    </div>

  </motion.div>
</div>
    </div>
  </section>
);
}
export default Contact;
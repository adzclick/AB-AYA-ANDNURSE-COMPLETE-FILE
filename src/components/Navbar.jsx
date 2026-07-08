import { Heart, Phone } from "lucide-react";

const Navbar = () => {
  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-md z-50">

      <div className="max-w-7xl mx-auto px-4 md:px-6 h-20 flex items-center justify-between">


        {/* Logo */}
        <div className="flex items-center gap-3">

          <div className="w-10 h-10 rounded-full bg-cyan-500 flex items-center justify-center">
            <Heart className="w-5 h-5 text-white fill-white" />
          </div>


          <h1 className="font-bold text-lg md:text-2xl text-slate-800">
            AB Aya & Nurses Centre
          </h1>

        </div>



        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-10 text-slate-700 font-medium">

          <li>
            <a
              href="#home"
              className="hover:text-cyan-500 transition"
            >
              Home
            </a>
          </li>


          <li>
            <a
              href="#services"
              className="hover:text-cyan-500 transition"
            >
              Services
            </a>
          </li>

  <li>
            <a
              href="#branches"
              className="hover:text-cyan-500 transition"
            >
              Branches
            </a>
          </li>
          <li>
            <a
              href="#about"
              className="hover:text-cyan-500 transition"
            >
              About
            </a>
          </li>


          <li>
            <a
              href="#contact"
              className="hover:text-cyan-500 transition"
            >
              Contact
            </a>
          </li>

        </ul>




        {/* Call Button */}
        <a
          href="tel:9144633022"
          className="bg-cyan-500 hover:bg-cyan-600 text-white rounded-full flex items-center justify-center w-11 h-11 md:w-auto md:h-auto md:px-6 md:py-3 gap-2 transition"
        >

          <Phone size={18} />


          {/* Desktop Text Only */}
          <span className="hidden md:block font-semibold">
            Call Now
          </span>


        </a>


      </div>

    </header>
  );
};

export default Navbar;
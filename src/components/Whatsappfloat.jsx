import { useState, useEffect } from "react";

const WhatsAppFloat = () => {
  const [visible, setVisible] = useState(false);

  const phoneNumber = "919144633022"; // country code + number, no + or spaces
  const message = "Hello! I would like to know more about AB AYA CENTRE SERVICE.";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  useEffect(() => {
    // Show button only after scrolling a bit, so it doesn't crowd the hero on first paint
    const onScroll = () => setVisible(window.scrollY > 200);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className={`fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-[60] transition-all duration-300 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      <span className="relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16">
        {/* pulse ring */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-75 animate-ping"></span>

        {/* button */}
        <span className="relative flex items-center justify-center w-full h-full rounded-full bg-[#25D366] shadow-lg hover:bg-[#20BD5A] hover:scale-110 transition-all duration-200">
          <svg
            viewBox="0 0 32 32"
            className="w-7 h-7 sm:w-8 sm:h-8 fill-white"
          >
            <path d="M16 0C7.163 0 0 7.163 0 16c0 2.822.741 5.556 2.148 7.966L0 32l8.24-2.104A15.93 15.93 0 0016 32c8.837 0 16-7.163 16-16S24.837 0 16 0zm0 29.333a13.28 13.28 0 01-6.77-1.852l-.485-.288-5.03 1.284 1.312-4.905-.316-.504A13.267 13.267 0 012.667 16C2.667 8.64 8.64 2.667 16 2.667S29.333 8.64 29.333 16 23.36 29.333 16 29.333z" />
            <path d="M23.36 19.52c-.4-.2-2.373-1.173-2.74-1.307-.368-.133-.635-.2-.902.2-.267.4-1.04 1.307-1.276 1.573-.235.267-.47.3-.87.1-.4-.2-1.688-.622-3.216-1.984-1.189-1.06-1.99-2.369-2.224-2.769-.235-.4-.025-.616.175-.815.18-.18.4-.47.6-.703.2-.235.267-.4.4-.667.133-.267.067-.5-.033-.7-.1-.2-.9-2.173-1.234-2.973-.325-.78-.655-.675-.9-.688-.233-.011-.5-.013-.766-.013-.267 0-.7.1-1.067.5-.367.4-1.4 1.367-1.4 3.334 0 1.966 1.434 3.867 1.634 4.133.2.267 2.822 4.31 6.837 6.043.955.412 1.7.658 2.28.842.958.305 1.83.262 2.52.159.769-.115 2.372-.97 2.706-1.907.334-.937.334-1.74.234-1.907-.1-.167-.367-.267-.767-.467z" />
          </svg>
        </span>
      </span>
    </a>
  );
};

export default WhatsAppFloat;

// import Services from "../components/Services";

import AboutUs from "../components/About";
import Contact from "../Components/Contact";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import HowItWorks from "../components/HowItWorks";
import Locations from "../components/Locations";
import Navbar from "../Components/Navbar";
import Services from "../components/Services";
import Testimonials from "../Components/Testimonials";
import WhyChooseUs from "../components/WhyChooseUs;";

// import Contact from "../Components/Contact";
// import Footer from "../components/Footer";
// import Hero from "../components/Hero";
// import HowItWorks from "../components/HowItWorks";
// import Navbar from "../Components/Navbar";
// // import NeedCareToday from "../components/NeedCareToday ";
// import Services from "../components/Services";
// import About from "../components/About";
// import Testimonials from "../Components/Testimonials";
// import WhyChooseUs from "../components/WhyChooseUs;";
// import Locations from "../components/Locations";




function Home() {
  return (
    <>
  <Navbar></Navbar>
<Hero></Hero>
   <AboutUs></AboutUs>
  <Locations></Locations>
<Services></Services>
<WhyChooseUs></WhyChooseUs>
<HowItWorks></HowItWorks>
     <Testimonials></Testimonials>
   <Contact></Contact>
      {/* <NeedCareToday></NeedCareToday> */}
<Footer></Footer>

    </>
  );
}

export default Home;
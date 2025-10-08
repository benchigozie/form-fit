import About from "@/components/About";
import FAQS from "@/components/FAQS";
import Hero from "@/components/Hero";
import Programs from "@/components/Programs";
import Testimonials from "@/components/Testimonials";
import Why from "@/components/Why";

function Home() {
  console.log("Home page rendered");
  return (
    <div>
      <Hero />
      <About />
      <Why />
      <Testimonials />
      <Programs />
      <FAQS />
    </div>
  )
}


export default Home;
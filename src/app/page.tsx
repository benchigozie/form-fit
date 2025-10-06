import About from "@/components/About";
import Hero from "@/components/Hero";
import Why from "@/components/Why";

function Home() {
  console.log("Home page rendered");
  return (
    <div>
      <Hero />
      <About />
      <Why />
    </div>
  )
}


export default Home;
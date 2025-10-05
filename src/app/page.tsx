import About from "@/components/About";
import Hero from "@/components/Hero";

function Home() {
  console.log("Home page rendered");
  return (
    <div>
      <Hero />
      <About />
    </div>
  )
}


export default Home;
import Contact from "@/components/Contact"
import FAQS from "@/components/FAQS"
import Plan from "@/components/Plan"
import TakePictures from "@/components/TakePictures"

function page() {
  return (
    <div>
      <Plan />
      <TakePictures />
      <FAQS />
      <Contact />
    </div>
  )
}

export default page
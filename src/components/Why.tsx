"use client"
import { motion } from "framer-motion";


function Why() {

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.25,
      },
    },
  };

  const card = {
    hidden: { y: 60, opacity: 0 },
    show: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring" as const,
        stiffness: 120,
        damping: 15,
        bounce: 0.4,
      },
    },
  };

  return (
    <section className="bg-my-black">
      <div className="max-w-(--max-width) mx-auto py-20 px-4">
        <h2 className="text-3xl md:text-5xl font-secondary mb-14 text-center">WHY GO WITH US?</h2>
        <div>
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            <motion.div 
            variants={card}
            className="bg-[url(/images/equipment.webp)] bg-cover bg-center rounded-lg shadow-lg px-8 py-20 relative"
            >
              <div className="z-20 relative">
                <h3 className="text-center font-semibold text-lg mb-2">State of the Art Equipment</h3>
                <p>the tools you use to train play a huge role in the results you achieve. That’s why we’ve invested in cutting-edge equipment designed to meet the needs of every fitness level.From beginners taking their first steps to seasoned athletes pushing their limits.</p>
              </div>
              <div className="w-full h-full top-0 left-0 absolute bg-black/60"></div>
            </motion.div>
            <motion.div 
             variants={card}
            className="bg-[url(/images/trainer.webp)] bg-cover bg-center rounded-lg shadow-lg px-8 py-20 relative"
            >
              <div className="z-20 relative">
                <h3 className="text-center font-semibold text-lg mb-2">World Class Trainers</h3>
                <p>Our trainers aren’t just fitness enthusiasts; they are certified professionals with years of experience helping people transform their health. our trainers take the time to understand your unique goals, fitness level, and lifestyle.</p>
              </div>
              <div className="w-full h-full top-0 left-0 absolute bg-black/60"></div>
            </motion.div>
            <motion.div 
             variants={card}
            className="bg-[url(/images/community.webp)] bg-cover bg-center rounded-lg shadow-lg px-8 py-20 relative"
            >
              <div className="z-20 relative">
                <h3 className="text-center font-semibold text-lg mb-2">Accountability System</h3>
                <p>We know that staying consistent is often harder than starting. That’s why FormFit has built a unique accountability system designed to keep you motivated, on track, and engaged long after the initial excitement fades.</p>
              </div>
              <div className="w-full h-full top-0 left-0 absolute bg-black/60"></div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Why
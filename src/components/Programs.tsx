"use client"
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

function Programs() {

    const container: Variants = {
        hidden: { opacity: 0 },
        show: {
          opacity: 1,
          transition: {
            staggerChildren: 0.25,
          },
        },
      };
    
      const card: Variants = {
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
        <section id="programs">
            <div className="max-w-(--max-width) mx-auto py-20 px-3 font-secondary bg-my">
                <h2 className="text-center text-3xl md:text-5xl">OUR PROGRAMS</h2>
                <motion.div 
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.4 }}
                className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-14 text-lg"
                >
                    <motion.div 
                    variants={card}
                    className="bg-[url(/images/bodybuilding.webp)] h-72 flex items-center justify-center bg-cover bg-center rounded-lg shadow-lg relative"
                    >
                        <h3 className="z-10">BODYBUILDING</h3>
                        <div className="absolute bg-black/60 w-full h-full left-0 top-0"></div>
                    </motion.div>
                    <motion.div 
                    variants={card}
                    className="bg-[url(/images/yoga.webp)] h-72 flex items-center justify-center bg-cover bg-center rounded-lg shadow-lg relative"
                    >
                        <h3 className="z-10">YOGA</h3>
                        <div className="absolute bg-black/60 w-full h-full left-0 top-0"></div>
                    </motion.div>
                    <motion.div 
                    variants={card}
                    className="bg-[url(/images/boxing.webp)] h-72 flex items-center justify-center bg-cover bg-center rounded-lg shadow-lg relative"
                    >
                        <h3 className="z-10">BOXING</h3>
                        <div className="absolute bg-black/60 w-full h-full left-0 top-0"></div>
                    </motion.div>
                    <motion.div 
                    variants={card}
                    className="bg-[url(/images/muaythai.webp)] h-72 flex items-center justify-center bg-cover bg-center rounded-lg shadow-lg relative"
                    >
                        <h3 className="z-10">MUAY THAI</h3>
                        <div className="absolute bg-black/60 w-full h-full left-0 top-0"></div>
                    </motion.div>
                    <motion.div 
                    variants={card}
                    className="bg-[url(/images/calisthenics.webp)] h-72 flex items-center justify-center bg-cover bg-center rounded-lg shadow-lg relative"
                    >
                        <h3 className="z-10">CALISTHENICS</h3>
                        <div className="absolute bg-black/60 w-full h-full left-0 top-0"></div>
                    </motion.div>
                    <motion.div 
                    variants={card}
                    className="bg-[url(/images/subhero1.webp)] h-72 flex items-center justify-center bg-cover bg-center rounded-lg shadow-lg relative"
                    >
                        <h3 className="z-10">POWERLIFTING</h3>
                        <div className="absolute bg-black/60 w-full h-full left-0 top-0"></div>
                    </motion.div>
                    <motion.div 
                    variants={card}
                    className="bg-[url(/images/subhero3.webp)] h-72 flex items-center justify-center bg-cover bg-center rounded-lg shadow-lg relative"
                    >
                        <h3 className="z-10">CROSSFIT</h3>
                        <div className="absolute bg-black/60 w-full h-full left-0 top-0"></div>
                    </motion.div>
                    <motion.div 
                    variants={card}
                    className="bg-[url(/images/weightloss.webp)] h-72 flex items-center justify-center bg-cover bg-center rounded-lg shadow-lg relative"
                    >
                        <h3 className="z-10">WEIGHT LOSS</h3>
                        <div className="absolute bg-black/60 w-full h-full left-0 top-0"></div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    )
}

export default Programs
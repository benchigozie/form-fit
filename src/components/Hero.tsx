"use client";
import { motion } from "framer-motion";
import { PlayCircle } from "lucide-react";
import Image from "next/image";
import hero1 from "../../public/images/subhero1.webp";
import hero2 from "../../public/images/subhero2.webp";
import hero3 from "../../public/images/subhero3.webp";
import hero4 from "../../public/images/subhero4.webp";
import Link from "next/link";



function Hero() {
    return (
        <div className="bg-[url(/images/hero.webp)] w-full h-screen flex flex-col justify-center items-center text-center px-4 bg-black">
            <motion.div
                className="hidden md:flex absolute z-20 gap-20 md:gap-[800px] -translate-y-48 md:-translate-y-30"
                initial={{ opacity: 0 }}
                animate={{ opacity: 2 }}
                transition={{ duration: 3, ease: "easeOut" }}
            >
                <div className="overflow-hidden w-24 md:w-32 h-36 md:h-42 bg-my-gray border-2 border-my-light-blue/50 rounded-md -rotate-[35deg]">
                    <Image src={hero1} alt="" />
                </div>
                <div className="overflow-hidden w-24 md:w-32 h-36 md:h-42 bg-my-gray border-2 border-my-light-blue/50 rounded-md rotate-[35deg]">
                    <Image src={hero2} alt="" />
                </div>
            </motion.div>
            <motion.h1
                className="text-3xl md:text-6xl font-secondary max-w-[700px] z-10"
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            ><span className="text-my-light-blue">TRANSFORM</span> YOUR MIND. BUILD YOUR DREAM <span className="text-my-light-blue">BODY.</span></motion.h1>
            <motion.div
                className="z-30 mt-8 flex gap-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 2, ease: "easeOut" }}
            >
                <button className="bg-my-deep-blue hover:bg-my-light-blue p-3 cursor-pointer">
                    <Link href="/get-started">Start your journey</Link>
                </button>
                <button className="bg-my-orange-white  hover:bg-my-blue-white text-my-gray p-3 cursor-pointer">
                    <a href="https://www.youtube.com/watch?v=dQw4w9WgXcQ">
                        <PlayCircle className="w-5 h-5 text-my-gray inline mr-2" />
                        Watch Video
                    </a>
                </button>
            </motion.div>
            <div className="bg-black/50 w-full h-screen absolute"></div>
            <motion.div
                className="flex absolute z-20 gap-16 md:gap-[800px] translate-y-48 md:translate-y-30"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 3, ease: "easeOut" }}
            >
                <div className="overflow-hidden w-20 md:w-32 h-32 md:h-42 bg-my-gray border-2 border-my-light-blue/50 rounded-md -rotate-[35deg]">
                    <Image src={hero3} alt="" />
                </div>
                <div className="overflow-hidden w-20 md:w-32 h-32 md:h-42 bg-my-gray border-2 border-my-light-blue/50 rounded-md rotate-[35deg]">
                    <Image src={hero4} alt="" />
                </div>
            </motion.div>
        </div>
    )
}

export default Hero
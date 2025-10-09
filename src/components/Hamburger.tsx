"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";


function Hamburger() {
    const [open, setOpen] = useState(false);

    return (
        <div className="relative">
            <div className="glass backdrop-blur-md bg-white/30 p-2 rounded-md hover:cursor-pointer" onClick={() => setOpen(!open)}>
                <button
                    className="w-6 h-6 flex flex-col justify-center items-center"
                >
                    <span
                        className={`block w-6 h-[2px] bg-white rounded transition-all duration-300 ${open ? "rotate-45 translate-y-[2px]" : "-translate-y-1"
                            }`}
                    ></span>
                    <span
                        className={`block w-6 h-[2px] bg-white rounded transition-all duration-300 ${open ? "-rotate-45 -translate-y-[2px]" : "translate-y-1"
                            }`}
                    ></span>
                </button>
            </div>
            <AnimatePresence>
                {
                    open && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.7, x: 200 }}
                            animate={{ opacity: 1, scale: 1, x: 0 }}
                            exit={{ opacity: 0, scale: 0.7, x: 200 }}
                            transition={{ duration: 0.3 }}
                            className="glass backdrop-blur-lg bg-white/30 absolute top-12 right-0 rounded-md z-40"
                        >
                            <ul className="rounded-md shadow-lg w-40 flex flex-col glass">
                                <li className="border-b border-my-orange-white p-3 hover:bg-my-light-blue hover:cursor-pointer transition-colors duration-300">
                                    <Link href="/" className="p-3">Home</Link>
                                </li>
                                <li className="border-b border-my-orange-white p-3 hover:bg-my-light-blue hover:cursor-pointer transition-colors duration-300">
                                    <Link href="/#about" className="p-3">About</Link>
                                </li>
                                <li className="border-b border-my-orange-white p-3 hover:bg-my-light-blue hover:cursor-pointer transition-colors duration-300">
                                    <Link href="/get-started" className="p-3">Pricing</Link>
                                </li>
                                <li className="border-b border-my-orange-white p-3 hover:bg-my-light-blue hover:cursor-pointer transition-colors duration-300">
                                    <Link href="#contact" className="p-3">Contact</Link>
                                </li>
                                <li className="p-3 hover:bg-my-light-blue hover:cursor-pointer transition-colors duration-300">
                                    <Link href="/#programs" className="p-3">Programs</Link>
                                </li>
                            </ul>
                        </motion.div>
                    )
                }
            </AnimatePresence>
        </div>
    );
}

export default Hamburger
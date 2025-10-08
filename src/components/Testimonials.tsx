"use client";
import Image, { StaticImageData } from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import person1Image from '../../public/images/person1.webp';
import person2Image from '../../public/images/person2.webp';
import person3Image from '../../public/images/person3.webp';
import person4Image from '../../public/images/person4.webp';

interface Testimonial {
    name: string;
    info: string;
    text: string;
    rating: number;
    image: StaticImageData;
}


const testimonials: Testimonial[] = [
    {
        name: "Sarah Johnson",
        info: "Weight Loss Journey",
        text: "When I joined FormFit six months ago, I could barely make it through a 10-minute session. Now, I’ve lost 18kg and gained a ton of confidence. The trainers genuinely care and keep you accountable. FormFit completely changed my lifestyle.",
        rating: 5,
        image: person4Image,
    },
    {
        name: "Daniel Okafor",
        info: "Jiu-Jitsu Student",
        text: "I started training at FormFit to improve my endurance for Jiu-Jitsu, and the difference is insane. The strength and conditioning programs are spot-on — I feel stronger, faster, and more explosive on the mat.",
        rating: 5,
        image: person2Image,
    },
    {
        name: "Amara Nwosu",
        info: "Yoga Enthusiast",
        text: "FormFit helped me rediscover the balance I was missing. The yoga instructors are patient, and the atmosphere is so welcoming. It’s not just a gym — it’s a community that encourages you to grow physically and mentally.",
        rating: 5,
        image: person3Image,
    },
    {
        name: "Michael Torres",
        info: "CrossFit Athlete",
        text: "Every session at FormFit pushes me past my limits. The trainers know how to challenge you without burning you out, and the equipment is top-tier. My performance and endurance have skyrocketed since joining.",
        rating: 5,
        image: person1Image,
    }
];

function Testimonials() {

    const [currentTestimonial, setCurrentTestimonial] = useState<Testimonial>(testimonials[0]);

    return (
        <section className="bg-my-gray">
            <div className="max-w-(--max-width) mx-auto py-20 px-3">
                <h2 className="text-3xl md:text-5xl font-secondary mb-14 text-center">WHAT OUR <span className="text-my-light-blue">CLIENTS</span> SAY</h2>
                <div className="glass bg-white/30 backdrop-blur-lg rounded-lg flex flex-col">
                    <div className="p-6 md:p-10 rounded-t-lg">
                        <div className="flex gap-4 mb-6">
                            <div className="w-17 h-17 bg-my-gray rounded-full flex items-center justify-center relative">
                                <Image src={currentTestimonial.image} alt={currentTestimonial.name} className="rounded-full z-10" />
                                <div className="bg-white text-lg absolute top-0 left-0 -z-10 blur-md w-full h-full rounded-full">ddd</div>
                            </div>
                            <div>
                                <p>{currentTestimonial.name}</p>
                                <p>{currentTestimonial.info}</p>
                            </div>
                        </div>
                        <div>
                            <p className="text-base mb-4">{currentTestimonial.text}</p>
                        </div>
                        <div className="relative">
                            <p className="text-my-light-blue text-lg z-10">
                                {'\u2605'.repeat(currentTestimonial.rating)}
                            </p>
                            <p className="text-white text-lg absolute top-0 left-0 -z-10 blur-[6px]">
                                {'\u2605'.repeat(currentTestimonial.rating)}
                            </p>
                        </div>
                    </div>
                    <div className="grid grid-cols-4 px-4 md:px-6 rounded-b-lg glass bg-white/20 backdrop-blur-md divide-white/45 divide-x-1">
                        {
                            testimonials.map((testimonial, index) => {

                                const isActive = currentTestimonial.name === testimonial.name;

                                return (
                                    <div key={index} className="flex gap-4 relative p-2 md:px-4 md:py-6 hover:cursor-pointer" onClick={() => setCurrentTestimonial(testimonial)}>
                                        <div className="w-11 h-11 md:w-14 md:h-14 rounded-full flex items-center justify-center">
                                            <Image src={testimonial.image} alt={testimonial.name} className="rounded-full bg-my-gray" />
                                        </div>
                                        <div className="hidden lg:block">
                                            <p>{testimonial.name}</p>
                                            <p>{testimonial.info}</p>
                                        </div>
                                        {isActive &&
                                            <motion.div
                                                layoutId="highlight-bar"
                                                className="absolute top-0 left-0 w-full h-1 bg-my-deep-blue rounded"
                                                transition={{ type: "spring", stiffness: 300, damping: 30, duration: 0.5 }}
                                            />
                                        }
                                    </div>
                                )
                            })
                        }
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Testimonials
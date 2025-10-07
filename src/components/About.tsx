import Image from "next/image";
import { use } from "react";
import aboutImage from '../../public/images/about.webp';

function About() {
    return (
        <section className="bg-my-gray">
            <div className="max-w-(--max-width) mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-20 px-4">
                    <div className="">
                        <Image src={aboutImage} alt="about Image" />
                    </div>
                    <div className="flex flex-col">
                        <h2 className="md:text-start text-center text-3xl md:text-6xl font-secondary mb-4">
                            BECOME A WARRIOR
                        </h2>
                        <p className="text-base md:text-xl">We are dedicated to helping individuals achieve their health and wellness goals through expert guidance, state-of-the-art equipment, and a supportive community. More than just a place towork out, FormFit represents a lifestyle committed to strength, balance, and personal growth.</p>
                        <div>
                            <ul className="list-disc marker:text-my-deep-blue pl-5 flex gap-10 md:text-lg mt-4">
                                <div>
                                    <li>Boxing</li>
                                    <li>Bodybuilding</li>
                                    <li>Yoga</li>
                                </div>
                                <div>
                                    <li>Jiu Jitsu</li>
                                    <li>Calisthenics</li>
                                    <li>Aerobics</li>
                                </div>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About
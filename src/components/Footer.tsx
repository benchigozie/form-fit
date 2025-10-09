import Image from "next/image";
import logoIcon from '../../public/images/logo.png';
import { Send } from "lucide-react";


function Footer() {
    return (
        <section>
            <div className="max-w-(--max-width) mx-auto pt-28 px-8 md:px-3 divide-my-orange-white/60 divide-y-2">
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-10 pb-20">
                    <div className="order-2 md:order-1 flex flex-col md:flex-row gap-8 md:gap-3">
                        <div className="w-22 h-auto">
                            <Image src={logoIcon} alt="logo" />
                        </div>
                    </div>
                    <div className="order-3 md:order-2">
                        <h3 className="font-semibold">Our links</h3>
                        <div className="mt-4">
                            <ul>
                                <li>Home</li>
                                <li>About</li>
                                <li>Pricing</li>
                                <li>Programs</li>
                                <li>Contact</li>
                            </ul>
                        </div>
                    </div>
                    <div className="order-4 md:order-3">
                        <h3 className="font-semibold">Contact Us</h3>
                        <div>
                            <div className="mt-4">
                                <ul>
                                    <li>bennchigozie@gmail.com</li>
                                    <li>+234 706 041 7539</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className="order-1 md:order-4">
                        <h3 className="font-semibold">Get fitness tips</h3>
                        <div className="bg-my-gray rounded-md p-1 flex justify-between mt-4">
                            <input type="email" placeholder="Enter Email" name="" id="" className="w-[80%] outline-none pl-3" />
                            <button className="bg-my-deep-blue p-2 rounded-md">
                                <Send />
                            </button>
                        </div>
                    </div>
                </div>
                <div>
                    <p className="py-6 text-sm">&copy; 2025 FormFit. All Rights Reserved.</p>
                </div>
            </div>
        </section>
    )
}

export default Footer
function Plan() {
    return (
        <section>
            <div className="max-w-(--max-width) mx-auto py-24 px-3">
                <h1 className="text-3xl md:text-5xl font-secondary text-center">CHOOSE THE PERFECT PACKAGE FOR YOU</h1>
                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    <div className="justify-self-center bg-my-deep-blue hover:bg-my-light-blue hover:translate-y-2 transition-transform duration-300 p-[2px] [clip-path:polygon(40%_0,100%_0,100%_80%,60%_100%,0_100%,0_20%)]">
                        <div className="bg-my-gray h-full px-9 md:px-16 py-24 [clip-path:polygon(40%_0,100%_0,100%_80%,60%_100%,0_100%,0_20%)] flex flex-col justify-center items-center">
                            <div>
                                <h2 className="text-2xl font-semibold mb-2">Basic Plan</h2>
                                <p className="text-4xl font-bold mb-3 font-secondary">$30<span className="text-lg font-primary font-normal">/month</span></p>
                                <ul className="mb-3 space-y-2">
                                    <li>Access to gym equipment</li>
                                    <li>Weekly fitness tips</li>
                                    <li>Fitness diet plan</li>
                                </ul>
                                <button className="bg-my-deep-blue hover:bg-my-light-blue text-white py-2 px-4 rounded hover:cursor-pointer">Get Started</button>
                            </div>
                        </div>
                    </div>
                    <div className="justify-self-center bg-my-deep-blue hover:bg-my-light-blue hover:translate-y-2 transition-transform duration-300 p-[2px] [clip-path:polygon(40%_0,100%_0,100%_80%,60%_100%,0_100%,0_20%)]">
                        <div className="bg-my-gray h-full px-9 md:px-16 py-24 [clip-path:polygon(40%_0,100%_0,100%_80%,60%_100%,0_100%,0_20%)] flex flex-col justify-center items-center">
                            <div>
                                <h2 className="text-2xl font-semibold mb-2">Standard Plan</h2>
                                <p className="text-4xl font-bold mb-3 font-secondary">$50<span className="text-lg font-primary font-normal">/month</span></p>
                                <ul className="mb-3 space-y-2">
                                    <li>Access to gym equipment</li>
                                    <li>Weekly fitness tips</li>
                                    <li>Fitness diet plan</li>
                                    <li>Personal trainer</li>
                                </ul>
                                <button className="bg-my-deep-blue hover:bg-my-light-blue text-white py-2 px-4 hover:cursor-pointer">Get Started</button>
                            </div>
                        </div>
                    </div>
                    <div className="justify-self-center bg-my-deep-blue hover:bg-my-light-blue hover:translate-y-2 transition-transform duration-300 p-[2px] [clip-path:polygon(40%_0,100%_0,100%_80%,60%_100%,0_100%,0_20%)]">
                        <div className="bg-my-gray h-full px-9 md:px-16 py-24 [clip-path:polygon(40%_0,100%_0,100%_80%,60%_100%,0_100%,0_20%)] flex flex-col justify-center items-center">
                            <div>
                                <h2 className="text-2xl font-semibold mb-2">Premium Plan</h2>
                                <p className="text-4xl font-bold mb-3 font-secondary">$70<span className="text-lg font-primary font-normal">/month</span></p>
                                <ul className="mb-3 space-y-2">
                                    <li>Access to gym equipment</li>
                                    <li>Weekly fitness tips</li>
                                    <li>Fitness diet plan</li>
                                    <li>Personal trainer</li>
                                    <li>Access to community</li>
                                </ul>
                                <button className="bg-my-deep-blue hover:bg-my-light-blue text-white py-2 px-4 hover:cursor-pointer">Get Started</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Plan
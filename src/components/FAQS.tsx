function FAQS() {
    return (
        <section className="bg-[url(/images/FAQ.webp)] bg-cover bg-center">
            <div className="max-w-(--max-width) mx-auto py-20 px-3">
                <div className="glass bg-white/15 backdrop-blur-lg rounded-lg px-6 md:px-28 py-10 md:py-16">
                    <h2 className="font-secondary text-center text-3xl md:text-4xl mb-6 md:mb-10">FAQs</h2>
                    <ul className="list-disc list-outside space-y-6">
                        <li>
                            <p className="font-semibold text-lg">Do I need prior experience to join FormFit programs?</p>
                            <p>Not at all! Whether you’re a complete beginner or an experienced athlete, our programs are designed to suit all levels.</p>
                        </li>
                        <li>
                            <p className="font-semibold text-lg">What types of programs do you offer?</p>
                            <p>We offer a wide range of fitness programs including Bodybuilding, Yoga, CrossFit, Boxing, Muay Thai, Calisthenics, Powerlifting, and Weight Loss training. Each program is designed to meet specific fitness goals, so you can choose what works best for you.</p>
                        </li>
                        <li>
                            <p className="font-semibold text-lg">Can I try FormFit before committing to a membership?</p>
                            <p>Yes! We offer a free trial session so you can experience our facilities, meet our trainers, and see firsthand how FormFit can help you reach your fitness goals before signing up.</p>
                        </li>
                        <li className="mb-10">
                            <p className="font-semibold text-lg">What makes FormFit different from other gyms?</p>
                            <p>Unlike standard gyms, we focus on creating a supportive community that motivates you every step of the way.</p>
                        </li>
                    </ul>
                </div>
            </div>
        </section>
    )
}

export default FAQS
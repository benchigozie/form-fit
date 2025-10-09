function TakePictures() {
  return (
    <section className="bg-[url('/images/pictures.webp')] bg-cover bg-center bg-no-repeat relative">
        <div className="max-w-(--max-width) mx-auto py-42 px-3">
            <div className="p-16 md:p-24 text-center relative z-10">
                <h1 className="text-3xl md:text-5xl font-secondary">TAKE PICTURES OF YOUR PROGRESS</h1>
                <p className="text-my-orange-white mt-6 text-lg">Dont forget to take pictures. Capture your progress, stay motivated and motivate others!</p>
                <p className="text-xl font-semibold mt-2">GOODLUCK WARRIOR.</p>
            </div>
        </div>
        <div className="absolute inset-0 bg-black opacity-40"></div>
    </section>
  )
}

export default TakePictures
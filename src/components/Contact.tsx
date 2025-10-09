import linkedinImage from '../../public/images/linkedin.png';
import facebookImage from '../../public/images/facebook.png';
import instagramImage from '../../public/images/instagram.png';
import Image from 'next/image';

function Contact() {
  return (
    <section id='contact' className='bg-gradient-to-tr from-my-gray via-neutral-700 to-my-gray'>
      <div className='max-w-(--max-width) mx-auto px-4 sm:px-6 lg:px-8 py-20'>
        <h2 className='text-3xl md:text-5xl font-secondary text-center'>CONTACT</h2>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-10 mt-14 '>
          <div>
            <h3 className='font-semibold'>Address</h3>
            <p>W73X+C4X Thorsby, Alabama, USA</p>
          </div>
          <div >
            <h3 className='font-semibold'>Working hours</h3>
            <p>Mon - Sat: 8am - 4pm</p>
          </div>
          <div>
            <h3 className='font-semibold'>Reach us</h3>
            <p>bennchigozie@gmail.com</p>
            <p>+234 706 041 7539</p>
            <div>
              <a href="https://www.linkedin.com/in/ben-chigozie/" target='_blank'>
                <Image src={linkedinImage} alt="LinkedIn" className='inline w-10 h-10 mr-3 mt-4' />
              </a>
              <a href="https://web.facebook.com/ben.chigozie.975424/" target='_blank'>
                <Image src={facebookImage} alt="Facebook" className='inline w-11 h-11 mr-3 mt-4' />
              </a>
              <a href="https://www.instagram.com/bennchigozie/" target='_blank'>
                <Image src={instagramImage} alt="Instagram" className='inline w-10 h-10 mr-3 mt-4' />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
"use client"

import logoImage from '../../public/images/logo.png';
import Link from 'next/link';
import Image from 'next/image';
import Hamburger from './Hamburger';




function Header() {

  return (
    <header className='fixed w-full px-2 md:px-4 py-3 z-40'>
      <div className='flex justify-between items-center max-w-(--max-width) mx-auto'>
        <Link href="/">
          <div className='glass backdrop-blur-md bg-white/30 p-2 rounded-md'>
            <Image alt="" src={logoImage} className='w-10' />
          </div>
        </Link>
        <nav className='glass backdrop-blur-md bg-white/30 py-3 md:px-3 lg:px-28 rounded-md w-[min(70%,700px)] hidden md:block'>
          <ul className='flex gap-4 justify-around'>
            <li className='hover:text-my-light-blue'>
              <Link href="/">Home</Link>
            </li>
            <li className='hover:text-my-light-blue'>
              <Link href="/#about">About</Link>
            </li>
            <li className='hover:text-my-light-blue'>
              <Link href="/get-started">Pricing</Link>
            </li>
            <li className='hover:text-my-light-blue'>
              <Link href="#contact">Contact</Link>
            </li>
            <li className='hover:text-my-light-blue'>
              <Link href="/#programs">Programs</Link>
            </li>
          </ul>
        </nav>
        <div className='glass backdrop-blur-md bg-white/30 p-[6px] rounded-md hidden md:block'>
          <button className='bg-my-deep-blue px-4 py-[6px] hover:bg-my-light-blue transition-colors duration-300 hover:cursor-pointer'>
            <Link href="/get-started">
              Let's Go
            </Link>
          </button>
        </div>
        <div className='md:hidden'>
          <Hamburger />
        </div>
      </div>
    </header>
  )
}

export default Header;
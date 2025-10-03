'use client'
import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="bg-white border-gray-200 px-4 lg:px-6 py-2.5 dark:bg-gray-800 shadow">
      <div className="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl">
        <Link href="/" className="flex items-center">
          <span className="self-center text-xl font-semibold whitespace-nowrap dark:text-white">Praktikum2</span>
        </Link>
        <div className="flex items-center lg:order-2">
          <Link href="/contact" className="mr-4 text-sm">Contact</Link>
          <button data-collapse-toggle="mobile-menu" type="button" className="inline-flex items-center p-2 ml-1 text-sm rounded-lg lg:hidden">
            <span className="sr-only">Open main menu</span>
            <svg className="w-6 h-6" aria-hidden="true" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M3 5h14a1 1 0 010 2H3a1 1 0 110-2zm0 4h14a1 1 0 010 2H3a1 1 0 110-2zm0 4h14a1 1 0 010 2H3a1 1 0 110-2z" clipRule="evenodd"></path></svg>
          </button>
        </div>
        <div className="hidden justify-between items-center w-full lg:flex lg:w-auto lg:order-1" id="mobile-menu">
          <ul className="flex flex-col mt-4 font-medium lg:flex-row lg:space-x-8 lg:mt-0">
            <li><Link href="/" className="block py-2 pr-4 pl-3">Home</Link></li>
            <li><Link href="/blog/1" className="block py-2 pr-4 pl-3">Blog</Link></li>
            <li><Link href="/about" className="block py-2 pr-4 pl-3">About</Link></li>
            <li><Link href="/contact" className="block py-2 pr-4 pl-3">Contact</Link></li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

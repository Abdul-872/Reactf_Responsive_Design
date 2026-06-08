import React from 'react'
import Buttons from './Buttons'

function Header() {
  return (
    <div className="py-3 bg-orange-200">
    <header className= " max-w-[55rem] m-auto flex items-center justify-between ">
      <h1><span className="font-extrabold text-amber-600 text-4xl">B</span>rand</h1>
      <div className="flex align-items justify-content gap-4 max-[550px]:hidden">
      <a>Pagal</a>
      <a>Mohan</a>
      <a>DSA</a>
      <a>Portfolio</a>
      </div>
      <Buttons />
    </header>
    </div>
  )
}

export default Header

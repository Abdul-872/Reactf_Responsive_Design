import React from 'react'
import Buttons from './Buttons'

function Hero() {
  return (
    
      <div className= "max-w-[40rem]  m-auto  py-[4rem] text-center">
      <h1 className="text-5xl font-bold font-serif ">The Best Way to learn <span className="bg-amber-600 text-white rounded-full px-2 py-1 leading-[6rem]">React</span>  is Here!</h1>
      <p className="text-lg mt-1 mb-1.5">
        Lorem ipsum  dolor sit amet consectetur adipisicing elit dolor sit amet consectetur adipisicing elit. Voluptatem qui debitis maxime?
      </p>
      <Buttons className="text-center" />
    </div>
  )
}

export default Hero

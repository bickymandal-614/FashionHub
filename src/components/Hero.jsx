import React from 'react'
import bg1 from "../assets/bg1.jpg"
import { Button } from '@mantine/core'

const Hero = () => {
  return (
    <div
      className="relative h-[70vh] bg-cover bg-center"
      style={{ backgroundImage: `url(${bg1})` }}
    >
      <div className="absolute inset-0 bg-black/40"></div>
      <div className="relative z-10 h-full mx-5 flex flex-col justify-center px-10 text-white">
        <h1 className="text-4xl font-bold mb-4">
          Premium Corporate Collection
        </h1>

        <p className="max-w-xl mb-6 text-gray-200">
          Create custom apparel that speaks your language. From concept to creation, we bring your vision to life with premium quality and attention to detail.
        </p>

        <div className="flex gap-4">
          <Button color="white" className="text-black">
            Customize Yours
          </Button>
          <Button variant="outline" color="white">
            Explore Collection
          </Button>
        </div>
      </div>
    </div>
  )
}

export default Hero

"use client";
import { TypeAnimation } from "react-type-animation"

// import { TypingAnimation } from "@/registry/magicui/typing-animation"

export function TypingAnnimationComponent() {
  return (
    <TypeAnimation
      sequence={[
        // Same substring at the start will only be typed out once, initially
        'Develop By Ikhlas',
        1000, // wait 1s before replacing "Mice" with "Hamsters"
        'Develop By for Testing',
        1000,
        // 'We produce food for Guinea Pigs',
        // 1000,
        // 'We produce food for Chinchillas',
        // 1000
      ]}
      wrapper="span"
      speed={50}
      style={{ fontSize: '16px', display: 'inline-block' }}
      repeat={Infinity}
    />
  )
}

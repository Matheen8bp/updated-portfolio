"use client"

import { Typewriter } from "react-simple-typewriter"

export function TypingName() {
  return (
    <span className="inline-block">
      I am{" "}
      <span className="text-primary relative">
        <Typewriter
          words={["matheen"]}
          loop={1}
          typeSpeed={100}
          deleteSpeed={50}
          cursor
          cursorStyle="|"
          cursorColor="#8B5CF6"
        />
      </span>
    </span>
  )
}


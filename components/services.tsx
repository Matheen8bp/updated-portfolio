import type React from "react"
import { Code, Palette, Globe } from "lucide-react"
import { CardWrapper } from "./ui/card-wrapper"

interface ServiceProps {
  title: string
  description: string
  icon: React.ReactNode
}

function ServiceCard({ title, description, icon }: ServiceProps) {
  return (
    <div className="group">
        <div className="rounded-xl p-[1px] bg-gradient-to-r from-indigo-600/10 via-purple-600/8 to-pink-500/8 group-hover:from-indigo-600/80 group-hover:via-purple-600/50 group-hover:to-pink-500/80 transition-all duration-300">
          <CardWrapper className="!p-6 !rounded-lg border-transparent bg-slate-800/40 backdrop-blur-md transform transition-transform duration-300 group-hover:scale-105 hover:border-white/10">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-indigo-700/30 to-purple-700/20 flex items-center justify-center text-indigo-300 transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_18px_60px_rgba(99,102,241,0.16)]">
                {icon}
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-semibold mb-1 text-slate-50">
                  {title}
                </h3>
                <p className="text-slate-200 leading-relaxed">
                  {description}
                </p>
              </div>
            </div>
          </CardWrapper>
        </div>
    </div>
  )
}

export function Services() {
  return (
    <div
      id="services"
      className="py-16 bg-gradient-to-b from-[#071026] via-[#0b1420] to-[#120617] text-slate-100"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
            What I Do
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg">
            I create impactful digital experiences that help businesses and individuals grow online.
            Here’s how I can help you turn ideas into reality.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <ServiceCard
            icon={<Code size={24} />}
            title="Website Design"
            description="I craft stunning, user-friendly, and responsive designs tailored to your needs."
          />
          <ServiceCard
            icon={<Palette size={24} />}
            title="UI/UX Design"
            description="Creating intuitive and engaging user experiences that delight users."
          />
          <ServiceCard
            icon={<Globe size={24} />}
            title="Web Development"
            description="Building fast, secure, and scalable web applications using modern technologies."
          />
        </div>
      </div>
    </div>
  )
}

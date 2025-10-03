import Image from "next/image"
import { cn } from "@/lib/utils"

interface LogoProps {
  width?: number
  height?: number
  className?: string
  priority?: boolean
}

export default function LogoLogin({ width = 260, height = 80, className, priority = true }: LogoProps) {
  return (
    <div className={cn("", className)}>
      <img
        src="/wiki-removebg-preview.png"
        alt="Think-Lab Group - Innovation, Development, Finance"
        width={width}
        height={height}
        
        // className="object-contain"
      />
    </div>
  )
}

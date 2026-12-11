import Image from "next/image"

/**
 * A phone around a real screenshot. The screen is taller than the capture, so the capture sits between
 * a status-bar strip (where the island lives) and a home-indicator strip: no corner or island ever
 * covers app content.
 */
export function Phone({
  src,
  alt,
  className = "",
  priority = false,
}: {
  src: string
  alt: string
  className?: string
  priority?: boolean
}) {
  return (
    <div
      className={`relative aspect-[390/925] rounded-[15%/6.4%] bg-[#0b0a09] p-[2.2%] shadow-[0_50px_90px_-30px_rgba(20,40,30,0.7),inset_0_0_0_1.5px_rgba(255,255,255,0.16)] ${className}`}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[12.5%/5.4%] bg-[#1b1815]">
        <div className="absolute inset-x-0 top-[5.6%] bottom-[3.2%]">
          <Image src={src} alt={alt} fill sizes="(max-width: 768px) 70vw, 360px" priority={priority} className="object-cover object-top" />
        </div>
        <span aria-hidden className="absolute top-[1.6%] left-1/2 h-[2.4%] w-[27%] -translate-x-1/2 rounded-full bg-black" />
        <span aria-hidden className="absolute bottom-[1.1%] left-1/2 h-[0.5%] w-[34%] -translate-x-1/2 rounded-full bg-white/35" />
      </div>
    </div>
  )
}

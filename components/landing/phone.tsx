import Image from "next/image"

/** A phone bezel around a real screenshot of the app. */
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
      className={`relative aspect-[390/844] overflow-hidden rounded-[2.6rem] bg-black p-[7px] shadow-[0_50px_90px_-30px_rgba(0,0,0,0.9),inset_0_0_0_1.5px_rgba(255,255,255,0.14)] ${className}`}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[2.1rem]">
        <Image src={src} alt={alt} fill sizes="(max-width: 768px) 70vw, 360px" priority={priority} className="object-cover object-top" />
      </div>
      <span aria-hidden className="absolute top-[13px] left-1/2 h-[22px] w-[74px] -translate-x-1/2 rounded-full bg-black" />
    </div>
  )
}

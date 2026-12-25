import Image from "next/image";

export default function OurStory() {
  return (
    <section className="bg-background px-6 py-12 md:py-16 lg:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-8 md:grid-cols-2 lg:gap-12">

        {/* Hotel Image */}
        <div className="relative">
          <div className="pointer-events-none absolute -bottom-3 -right-3 hidden h-full w-full rounded-2xl border-2 border-[#B8955A]/50 sm:block" />

          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#E4E1D8] shadow-sm">
            <Image
              src="/images/about-hotel.png"
              alt="Hotel Hiland"
              fill
              unoptimized
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
        </div>

        {/* Story Content */}
        <div>
          <p className="mb-2 font-sans text-xs font-bold uppercase tracking-[0.28em] text-[#B8955A]">
            Our Story
          </p>

          <h2 className="font-heading text-3xl font-semibold leading-tight text-[#084C2B] sm:text-4xl lg:text-[42px]">
            A Place Where Comfort Meets Hospitality
          </h2>

          <p className="mt-4 font-sans text-sm leading-7 text-muted sm:text-base">
            Welcome to Hotel Hiland, where we believe every stay should feel
            comfortable and welcoming. Our aim is to provide guests with a
            pleasant environment and thoughtful hospitality.
          </p>

          <p className="mt-3 font-sans text-sm leading-7 text-muted sm:text-base">
            Whether you are travelling for business, family visits or personal
            reasons, we strive to make your time with us relaxing and memorable.
          </p>

          <div className="mt-5 h-[2px] w-14 bg-[#B8955A]" />
        </div>

      </div>
    </section>
  );
}

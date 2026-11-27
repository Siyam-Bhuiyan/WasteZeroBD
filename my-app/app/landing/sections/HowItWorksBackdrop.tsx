import Image from "next/image";

// Street scene behind the "How it works" heading, which sits in the picture's pale sky.
// On phones it goes under the heading instead, so the people at both sides are not cropped off.
export function HowItWorksBackdrop() {
  return (
    <div aria-hidden="true" className="mt-6 overflow-hidden rounded-3xl md:absolute md:inset-0 md:mt-0 md:rounded-none">
      {/* unoptimized: the file is already small, and resizing it again would soften it */}
      <Image
        src="/green-streets.webp"
        alt=""
        width={1536}
        height={1024}
        unoptimized
        className="h-auto w-full md:h-full md:object-cover md:object-bottom"
      />
    </div>
  );
}

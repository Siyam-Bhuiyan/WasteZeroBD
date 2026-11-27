import fs from "fs";
import path from "path";
import Image from "next/image";

// Optional picture behind "How it works": save it in /public under one of these names
const names = ["how-it-works.webp", "how-it-works.jpg", "how-it-works.jpeg", "how-it-works.png"];

export function HowItWorksBackdrop() {
  const file = names.find((name) => fs.existsSync(path.join(process.cwd(), "public", name)));
  if (!file) return null;

  // The picture fades out at the top and bottom, and a light wash keeps the text readable
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,transparent,#000_14%,#000_86%,transparent)]"
    >
      <Image src={`/${file}`} alt="" fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-cream/55" />
    </div>
  );
}

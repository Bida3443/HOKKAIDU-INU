// app/gallery/page.tsx
import Image from "next/image";

const images = [
  { id: 1, src: "/images/pic 1.png", alt: "Pic 1" },
  { id: 2, src: "/images/pic 2.png", alt: "Pic 2" },
  { id: 3, src: "/images/pic 3.png", alt: "Pic 3" },
  { id: 4, src: "/images/pic 4.png", alt: "Pic 4" },
  { id: 5, src: "/images/pic 5.png", alt: "Pic 5" },
  { id: 6, src: "/images/pic 6.png", alt: "Pic 6" },
  { id: 7, src: "/images/pic 7.png", alt: "Pic 7" },
  { id: 8, src: "/images/pic 8.png", alt: "Pic 8" },
  { id: 9, src: "/images/pic 9.png", alt: "Pic 9" },
  { id: 10, src: "/images/pic 10.png", alt: "Pic 10" },
  { id: 11, src: "/images/pic 11.png", alt: "Pic 11" },
  { id: 12, src: "/images/pic 1.png", alt: "Pic 1" },
  { id: 13, src: "/images/pic 13.png", alt: "Pic 13" },
  { id: 14, src: "/images/pic 14.png", alt: "Pic 14" },
  { id: 15, src: "/images/pic 15.png", alt: "Pic 15" },
  { id: 16, src: "/images/pic 16.png", alt: "Pic 16" },
  { id: 17, src: "/images/pic 17.png", alt: "Pic 17" },
  { id: 18, src: "/images/pic 18.png", alt: "Pic 18" },
  { id: 19, src: "/images/pic 19.png", alt: "Pic 19" },
  { id: 20, src: "/images/pic 20.png", alt: "Pic 20" },
  { id: 21, src: "/images/pic 21.png", alt: "Pic 21" },
  { id: 22, src: "/images/pic 22.png", alt: "Pic 22" },
  { id: 23, src: "/images/pic 2.png", alt: "Pic 2" },
  { id: 24, src: "/images/pic 24.png", alt: "Pic 24" },
  { id: 25, src: "/images/pic 25.png", alt: "Pic 25" },
  { id: 26, src: "/images/pic 26.png", alt: "Pic 26" },
  { id: 27, src: "/images/pic 27.png", alt: "Pic 27" },
  { id: 28, src: "/images/pic 28.png", alt: "Pic 28" },
  { id: 29, src: "/images/pic 29.png", alt: "Pic 29" },
  { id: 30, src: "/images/pic 30.png", alt: "Pic 30" },
  { id: 31, src: "/images/pic 31.png", alt: "Pic 31" },
  { id: 32, src: "/images/pic 32.png", alt: "Pic 32" },
  { id: 33, src: "/images/pic 21.png", alt: "Pic 21" },
//   { id: 34, src: "/images/pic 20.png", alt: "Pic 20" },
  { id: 35, src: "/images/pic 27.png", alt: "Pic 27" },
  { id: 36, src: "/images/pic 3.png", alt: "Pic 3" },
];

export default function PublicImages() {
  return (
    <div className="relative w-full columns-5 gap-4 space-y-4 p-6 z-10 break-inside-avoid">
      {images.map((img) => (
        <div key={img.id} className="relative w-full rounded-xl overflow-hidden shadow-lg">
          <Image
            src={img.src}
            alt={img.alt}
            width={500}
            height={500}
            // fill
            className="bg-cover w-full h-auto hover:scale-110 transition-transform duration-300 "
          />
        </div>
      ))}
    </div>
  );
}
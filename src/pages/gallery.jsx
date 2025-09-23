import img1 from "../assets/img/gallery/1.jpg";
import img2 from "../assets/img/gallery/2.webp";
import img3 from "../assets/img/gallery/3.webp";
import img4 from "../assets/img/gallery/4.webp";
import img5 from "../assets/img/gallery/5.webp";
import img6 from "../assets/img/gallery/6.webp";
import img7 from "../assets/img/gallery/7.webp";

export default function Gallery() {
  return (
    <section id="gallery" className="w-full min-h-screen bg-gray-50 py-16 px-6">
      <h1 className="text-5xl font-bold text-right mb-8 text-[#552729]">
        Potret Kenangan Manis
      </h1>

      {/* Masonry layout pakai columns */}
      <div className="columns-2 sm:columns-2 md:columns-3 lg:columns-5 gap-4 space-y-4">
        {[
          img1,
          img2,
          img3,
          img4,
          img5,
          img6,
          img7,
          img1,
          img2,
          img3,
          img4,
          img5,
          img6,
          img7,
        ].map((img, idx) => (
          <img
            key={idx}
            className="w-full object-cover object-center break-inside-avoid grayscale hover:grayscale-0 transition duration-300"
            src={img}
            alt={`gallery-photo-${idx}`}
          />
        ))}
      </div>
    </section>
  );
}

import imgStories from "../assets/img/imgstories.png";

export default function Stories() {
  return (
    <section id="stories" className="w-full min-h-screen bg-gray-50 py-16 px-6">
      <div className="w-full grid md:grid-cols-[1fr_2fr]">
        {/* === Gambar kiri === */}
        <div className="flex justify-left pt-10">
          <img
            src={imgStories}
            alt="Cafe Pondok Cinta"
            className="shadow-lg w-95 object-cover"
          />
        </div>

        {/* === Teks kanan === */}
        <div className="flex flex-col justify-end text-left md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold font-inknut text-[#552729] mb-2 mt-5">
            Secangkir Cinta
          </h1>
          <h1 className="text-4xl md:text-5xl font-bold font-inknut text-[#552729] mb-8">
            di Setiap Tegukan ...
          </h1>
          <p className="text-gray-600 text-xl leading-relaxed text-worksans text-justify">
            Di sudut kecil bernama Cafe Pondok Cinta, sepasang insan menulis bab
            baru di masa senja mereka. Dengan tangan yang meracik dan hati yang
            tulus, mereka menyajikan kopi yang dibumbui cinta dan kenangan.
          </p>
        </div>
      </div>
    </section>
  );
}

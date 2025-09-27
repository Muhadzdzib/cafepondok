import imgStories from "../assets/img/imgstories.png";
import ScrollVelocity from "../components/ScrollVelocity.jsx";

export default function Stories() {
  return (
    <section
      id="stories"
      className="w-full min-h-screen bg-gray-50 py-16 px-6"
    >
      {/* Flex utama */}
      <div className="flex flex-col md:flex-row gap-1 bg-fuchsia-400 min-h-[600px]">
        {/* === Gambar kiri === */}
        <div className="w-full md:w-1/3 flex justify-start pt-10 bg-amber-400">
          <img
            src={imgStories}
            alt="Cafe Pondok Cinta"
            className="shadow-lg w-100 object-cover"
          />
        </div>

        {/* === Teks kanan === */}
        <div className="w-full md:w-2/3 flex flex-col justify-between text-left bg-amber-300 h-full">
          {/* Text atas pakai velocity */}
          <div className="mb-6 mt-10">
            <ScrollVelocity
              texts={["Selamat datang di Cafe Pondok Cinta"]}
              velocity={50}
              scrollerClassName="text-lg md:text-xl text-[#8B5E3C] font-semibold"
            />
          </div>

          {/* Spacer otomatis dorong ke bawah */}
          <div className="flex-grow"></div>

          {/* Text bawah selalu di dasar */}
          <div className="bg-gray-100 p-4 flex flex-col">
            <h1 className="text-4xl md:text-5xl font-bold font-inknut text-[#552729] mb-2">
              Secangkir Cinta
            </h1>
            <h1 className="text-4xl md:text-5xl font-bold font-inknut text-[#552729] mb-8">
              di Setiap Tegukan ...
            </h1>
            <p className="text-gray-600 text-xl leading-relaxed text-worksans">
              Di sudut kecil bernama Cafe Pondok Cinta, sepasang insan menulis
              bab baru di masa senja mereka. Dengan tangan yang meracik dan hati
              yang tulus, mereka menyajikan kopi yang dibumbui cinta dan
              kenangan.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

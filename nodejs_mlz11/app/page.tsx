import Image from "next/image";

export default function Home() {
  return (
    <>
      {/* navbar  section*/}
      <section className="bg-white text-gray-900 font-sans">
        <nav className="flex items-center  justify-between px-4 py-2 shadow-sm sticky top-0 bg-white z-50">
          <div className="flex items-center">
            <a href="">
              <Image src="/globe.svg" alt="Globe Icon" width={20} height={25} />
            </a>
            <div className="font-bold text-xl ml-4">LUTFI</div>
          </div>
          <div className="font-semibold">
            <ul className="hidden md:flex gap-6 font-sans">
              <li className="hover:text-yellow-300 hover:underline cursor-pointer">
                {" "}
                About
              </li>
              <li className="hover:text-yellow-300 hover:underline cursor-pointer">
                {" "}
                Pages
              </li>
              <li className="hover:text-yellow-300 hover:underline cursor-pointer">
                {" "}
                Blog
              </li>
              <li className="hover:text-yellow-300 hover:underline cursor-pointer">
                {" "}
                Portofolio
              </li>
              <li className="hover:text-yellow-300 hover:underline cursor-pointer">
                {" "}
                kontak
              </li>
            </ul>
          </div>
          <button className="bg-black text-white hover:text-yellow-300 hover:underline px-4 py-2 rounded-2xl cursor-pointer text-sm">
            kontak saya
          </button>
        </nav>
      </section>
      {/* end navbar section */}

      {/* hero section */}
      <section className="container mx-auto px-10 md:px-10 py-6 flex flex-col md:flex-row items-center justify-center">
        {/* Bagian teks */}
        <div className="flex-1 flex flex-col items-center text-center">
          <h1 className="text-3xl md:text-4xl font-bold">
            Halo, saya M.Lutfilah Zaki - <br />
            <span className="text-yellow-300">frontend developer</span>
          </h1>
          <p className="text-lg text-gray-600">
            Saya adalah frontend developer pemula yang masih belajar <br />
            (kinda skill isu)
          </p>
          <div className="space-x-4">
            <button className="bg-yellow-300 text-white hover:text-black hover:underline px-4 py-2 rounded-3xl cursor-pointer">
              Contact me
            </button>
            <button className="bg-black text-white hover:underline px-4 py-2 rounded-3xl cursor-pointer">
              More info
            </button>
          </div>
        </div>

        {/* Bagian foto */}
        <div className="mt-8 md:mt-0 flex justify-center md:justify-end">
          <Image
            src="/foto_SMK_2.jpg"
            alt="Fotoku jir"
            width={200}
            height={200}
            className="rounded-2xl shadow-lg w-48 md:w-64 border-black border-4"
          />
        </div>
      </section>
      {/* end hero section */}

      {/* Service section */}
      <section className="px-6 md:px-10 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        <div className="shadow-lg rounded-2xl p-4 text-center">
          <h3 className="font-bold text-lg">Frontend Developer</h3>
        </div>
        <div className="shadow-lg rounded-2xl p-4 text-center">
          <h3 className="font-bold text-lg">Roleplay Admin</h3>
        </div>
        <div className="shadow-lg rounded-2xl p-4 text-center">
          <h3 className="font-bold text-lg">Freelancer</h3>
        </div>
      </section>
      {/* end service section */}

      {/* About section */}
      {/* About Section */}
      <section className="grid md:grid-cols-2 gap-10 px-6 md:px-10 py-16 items-center">
        <div className="flex justify-center">
          <Image
            src="/merasa_hebat.jpeg"
            alt="merasa keren"
            width={300}
            height={400}
            className="rounded-2xl shadow-lg w-64 md:w-80"
          />
        </div>
        <div>
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Butuh penatahaan halaman website atau aplikasi yang menarik?,hubungi
            saya!
          </h2>
          <p className="text-gray-600 text-sm md:text-base">
            Saya adalah seorang frontend developer yang berfokus pada pembuatan
            desain yang menarik dan fungsional untuk berbagai platform. Dengan
            pengalaman dalam HTML, CSS, dan JavaScript, saya mampu menciptakan
            antarmuka pengguna yang responsif dan intuitif.
          </p>
          <div className="mt-6">
            <h3 className="font-semibold mb-2">desain skill saya</h3>
            <p className="text-sm">Photoshop 30%</p>
            <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
              <div className="bg-yellow-500 h-3 rounded-full w-[30%]"></div>
            </div>
            <p className="text-sm">Illustrator 40%</p>
            <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
              <div className="bg-yellow-500 h-3 rounded-full w-[40%]"></div>
            </div>
            <p className="text-sm">Sketch 65%</p>
            <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
              <div className="bg-yellow-500 h-3 rounded-full w-[65%]"></div>
            </div>
          </div>
        </div>
      </section>
      {/* end About section */}

      {/* Skills Section */}
      <section className="px-6 md:px-10 py-16 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6">
        <div className="shadow-lg rounded-2xl p-4 text-center">
          <h3 className="font-bold text-lg">UI/UX Design</h3>
        </div>
        <div className="shadow-lg rounded-2xl p-4 text-center">
          <h3 className="font-bold text-lg">Graphic Design</h3>
        </div>
        <div className="shadow-lg rounded-2xl p-4 text-center">
          <h3 className="font-bold text-lg">Motion Design</h3>
        </div>
        <div className="shadow-lg rounded-2xl p-4 text-center">
          <h3 className="font-bold text-lg">Photo Retouch</h3>
        </div>
      </section>

      {/* end Skills section */}
    </>
  );
}

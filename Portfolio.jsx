export default function Portfolio() {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      <div className="text-center max-w-3xl px-6">
        <h1 className="text-6xl font-black">
          Pari <span className="text-pink-500">Agarwal</span>
        </h1>

        <p className="mt-6 text-xl text-gray-300">
          Social Media Management • Content Creation • Digital Marketing
        </p>

        <a
          href="https://www.linkedin.com/in/pari-agarwal-6b5220385"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-8 px-8 py-4 bg-pink-500 rounded-2xl text-white font-bold"
        >
          LinkedIn
        </a>
      </div>
    </div>
  );
}

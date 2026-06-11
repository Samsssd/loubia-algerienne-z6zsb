export default function Home() {
  return (
    <main className="flex-1">
      <section className="relative h-[60vh] bg-cover bg-center flex items-center justify-center text-white" style={{ backgroundImage: "url('/globe.svg')" }}>
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative z-10 text-center">
          <h1 className="text-5xl font-bold mb-4">Explorez l'Algérie</h1>
          <p className="text-xl mb-6">Découvrez des destinations uniques et des expériences inoubliables.</p>
          <a href="/destinations" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition duration-300">
            Voir les destinations
          </a>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Destinations populaires</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <img src="/window.svg" alt="Alger" className="w-full h-48 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Alger</h3>
                <p className="text-gray-600">Découvrez la capitale algérienne, riche en histoire et en culture.</p>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <img src="/vercel.svg" alt="Oran" className="w-full h-48 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Oran</h3>
                <p className="text-gray-600">Une ville côtière dynamique avec une scène culturelle vibrante.</p>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <img src="/file.svg" alt="Constantine" className="w-full h-48 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">Constantine</h3>
                <p className="text-gray-600">Connu pour ses ponts suspendus et son architecture impressionnante.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Prêt à voyager ?</h2>
          <p className="text-lg text-gray-600 mb-8">Contactez-nous pour planifier votre prochain voyage.</p>
          <a href="/contact" className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition duration-300">
            Contactez-nous
          </a>
        </div>
      </section>
    </main>
  );
}
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <h3 className="text-xl font-bold">Voyage Algérien</h3>
            <p className="text-gray-400">Découvrez l'Algérie avec nous</p>
          </div>
          <nav className="flex space-x-6">
            <Link href="/" className="text-gray-300 hover:text-white">
              Accueil
            </Link>
            <Link href="/destinations" className="text-gray-300 hover:text-white">
              Destinations
            </Link>
            <Link href="/services" className="text-gray-300 hover:text-white">
              Services
            </Link>
            <Link href="/contact" className="text-gray-300 hover:text-white">
              Contact
            </Link>
          </nav>
        </div>
        <div className="mt-6 pt-6 border-t border-gray-700 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Voyage Algérien. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
export default function Services() {
  const services = [
    {
      id: 1,
      title: "Voyages sur mesure",
      description: "Des voyages personnalisés pour répondre à vos envies et besoins spécifiques.",
    },
    {
      id: 2,
      title: "Circuits organisés",
      description: "Des circuits tout compris pour découvrir l'Algérie en toute sérénité.",
    },
    {
      id: 3,
      title: "Réservations d'hôtels",
      description: "Réservation d'hébergements de qualité à travers tout le pays.",
    },
    {
      id: 4,
      title: "Location de voitures",
      description: "Location de véhicules pour explorer l'Algérie à votre rythme.",
    },
    {
      id: 5,
      title: "Assistance voyage",
      description: "Une assistance 24/7 pour vous accompagner durant votre séjour.",
    },
    {
      id: 6,
      title: "Excursions et activités",
      description: "Des activités locales pour découvrir la culture et les paysages algériens.",
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-12">Nos Services</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div key={service.id} className="bg-white rounded-lg shadow-md overflow-hidden p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">{service.title}</h2>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
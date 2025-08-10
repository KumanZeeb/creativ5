// Data gathering dengan gambar lokal
const gatheringData = [
  {
    id: 1,
    title: "Executive Retreat",
    img: "/assets/images/famgat2.jpg" // Path dari public folder
  },
  {
    id: 2,
    title: "Family Day",
    img: "/assets/images/famgat1.jpg"
  },
  {
    id: 3,
    title: "Team Building",
    img: "/assets/images/famgat3.jpg"
  },
  {
    id: 4,
    title: "Annual Gala",
    img: "/assets/images/famgat4.jpg"
  }
];

const Gathering = () => {
  return (
    <section id="gathering" className="py-20 px-4 bg-neutral-900 border-t border-amber-500/10">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-sans font-bold text-center text-amber-400 mb-4">
          <span className="text-amber-100/80 font-light block text-xl mb-2 tracking-wider">EXCLUSIVE GATHERINGS</span>
          Family & Employee Experiences
        </h2>
        
        <p className="max-w-2xl mx-auto text-center text-amber-100/70 mb-12">
          Curated moments that strengthen bonds and create lasting memories
        </p>

        {/* Grid Gambar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {gatheringData.map((item) => (
            <div 
              key={item.id}
              className="group relative overflow-hidden rounded-lg aspect-[4/3] hover:shadow-xl hover:shadow-amber-500/10 transition-all"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  e.currentTarget.src = "/fallback-image.jpg"; // Fallback jika gambar error
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/80 via-neutral-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <h3 className="text-amber-50 font-sans text-lg">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Tombol CTA */}
        <div className="text-center mt-12">
          <button className="px-8 py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-neutral-900 font-medium tracking-wider rounded-sm hover:from-amber-600 hover:to-amber-700 transition-all shadow-lg hover:shadow-amber-500/30">
            EXPLORE OUR GATHERINGS
          </button>
        </div>
      </div>
    </section>
  );
};

export default Gathering;
const Awarding = () => {
  return (
    <section id="awards" className="py-20 bg-neutral-900 px-4 border-t border-amber-500/10">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-serif font-bold text-center text-amber-400 mb-4">
          <span className="text-amber-100/80 font-light block text-xl mb-2 tracking-wider">RECOGNITION</span>
          Our Awards
        </h2>
        
        <p className="max-w-2xl mx-auto text-center text-amber-100/70 mb-12">
          Honored for our excellence in event curation and client satisfaction
        </p>

        <div className="flex flex-wrap justify-center gap-8">
          {[
            { id: 1, title: "Best Luxury Event Organizer 2023", year: "2023" },
            { id: 2, title: "Excellence in Creative Design", year: "2022" },
            { id: 3, title: "Client's Choice Award", year: "2021" }
          ].map((award) => (
            <div 
              key={award.id} 
              className="w-72 p-6 bg-neutral-800/50 rounded-lg border border-amber-500/10 hover:border-amber-500/30 transition-all hover:translate-y-[-4px] group"
            >
              <div className="relative h-40 w-full mb-4 overflow-hidden rounded">
                <img 
                  src={`https://picsum.photos/400/300?award=${award.id}`} 
                  alt={award.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/70 via-neutral-900/10 to-transparent" />
              </div>
              <h3 className="text-lg font-serif font-medium text-amber-300 text-center">{award.title}</h3>
              <p className="text-center text-amber-500 text-sm mt-2">{award.year}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="px-8 py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-neutral-900 font-medium tracking-wider rounded-sm hover:from-amber-600 hover:to-amber-700 transition-all shadow-lg hover:shadow-amber-500/30">
            VIEW ALL ACHIEVEMENTS
          </button>
        </div>
      </div>
    </section>
  );
};

export default Awarding;
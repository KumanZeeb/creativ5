import { 
  FiBriefcase, 
  FiCalendar, 
  FiAward, 
  FiMusic
} from 'react-icons/fi';

const EventsHandled = () => {
  // Pastel color palette
  const pastelColors = [
    'bg-pink-200',
    'bg-blue-200',
    'bg-green-200',
    'bg-purple-200',
    'bg-yellow-200'
  ];

  // Bubble configurations
  const bubbles = [
    { size: 'w-[200px] h-[200px]', top: 'top-40', left: 'left-40', color: pastelColors[0] },
    { size: 'w-[280px] h-[280px]', top: 'top-64', left: 'right-40', color: pastelColors[2] },
    { size: 'w-[240px] h-[240px]', top: 'bottom-40', left: 'left-32', color: pastelColors[1] },
    { size: 'w-[180px] h-[180px]', top: 'bottom-32', left: 'right-48', color: pastelColors[3] },
    { size: 'w-[300px] h-[300px]', top: 'top-1/3', left: 'left-1/4', color: pastelColors[4] },
  ];

  return (
    <section id="events" className="py-20 bg-white px-4 border-t border-neutral-200 relative overflow-hidden">
      {/* Pastel Bubbles Background */}
      {bubbles.map((bubble, idx) => (
        <div
          key={idx}
          className={`absolute rounded-full opacity-30 ${bubble.color} ${bubble.size} ${bubble.top} ${bubble.left} -z-10`}
          style={{
            filter: 'blur(60px)',
          }}
        />
      ))}

      <div className="max-w-7xl mx-auto relative z-20">
        <h2 className="text-4xl font-sans font-bold text-center text-amber-500 mb-4">
          <span className="text-neutral-600 font-light block text-xl mb-2 tracking-wider">2019 - SAAT INI</span>
          EVENT YANG KAMI TANGANI
        </h2>
        
        <div className="flex flex-col lg:flex-row gap-12 mt-12">
          {/* Timeline Section */}
          <div className="lg:w-1/3 flex flex-col items-center lg:items-start">
            <div className="flex items-center gap-4 text-neutral-800">
              <div>
                <div className="text-6xl font-sans font-light leading-none">50+</div>
                <p className="text-neutral-500 text-sm mt-2">
                  Event terselenggara
                </p>
              </div>
            </div>
          </div>
          
          {/* Events Grid */}
          <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              {
                title: "MICE",
                subItems: [
                  "Opening Ceremony",
                  "Meetings",
                  "Conferences",
                  "Conventions/Seminar",
                  "Exhibition"
                ],
                icon: <FiBriefcase className="text-neutral-800 text-2xl" />
              },
              {
                title: "SPORTS & OUTDOOR ACT",
                subItems: [
                  "Sport & Competition",
                  "Outbound Team Building",
                  "Automotive Gathering"
                ],
                icon: <FiAward className="text-neutral-800 text-2xl" />
              },
              {
                title: "SPECIAL EVENTS",
                subItems: [
                  "Corporate Gathering",
                  "Product Launching",
                  "Company Anniversary"
                ],
                icon: <FiCalendar className="text-neutral-800 text-2xl" />
              },
              {
                title: "MUSIC CONCERT",
                subItems: [
                  "Soundrenaline",
                  "Festival Music"
                ],
                icon: <FiMusic className="text-neutral-800 text-2xl" />
              }
            ].map((event, idx) => (
              <div 
                key={idx}
                className="bg-neutral-50 p-6 rounded-lg hover:bg-neutral-100 transition-all group hover:shadow-lg border border-neutral-200 relative overflow-hidden"
              >
                {/* Card Accent */}
                <div 
                  className={`absolute -bottom-8 -right-8 w-24 h-24 rounded-full opacity-15 ${pastelColors[idx % pastelColors.length]}`}
                  style={{ filter: 'blur(20px)' }}
                />
                
                <div className="flex items-start gap-4 relative z-10">
                  <div className="p-2 bg-neutral-200 rounded-full group-hover:bg-neutral-300 transition-all">
                    {event.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-sans font-medium text-neutral-900 mb-2">
                      {event.title}
                    </h3>
                    <ul className="space-y-1.5">
                      {event.subItems.map((item, index) => (
                        <li 
                          key={index}
                          className="text-neutral-600 text-sm flex items-center"
                        >
                          <span className="text-amber-500 mr-2">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventsHandled;
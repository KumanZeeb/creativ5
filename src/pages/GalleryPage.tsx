import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { toast } from "react-hot-toast";

interface GalleryItem {
  id: number;
  type: 'image' | 'video';
  title: string;
  category: string;
  description: string;
  url: string;
  highlight?: boolean;
  stats?: string;
}

interface Testimonial {
  id: number;
  name: string;
  role: string;
  avatar: string;
  message: string;
}

interface CategoryInfo {
  description: string;
  services: string[];
}

type CategoryName = "MICE" | "Special Events" | "Sports & Outdoor" | "Awarding" | "Familly Gathering" | "Employee Gathering";

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/uploads';

const GalleryPage = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState<"All" | CategoryName>("All");
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [galleryRes, testimonialsRes] = await Promise.all([
          fetch(`${API_BASE}/gallery.php`),
          fetch(`${API_BASE}/testimonials.php`)
        ]);

        if (!galleryRes.ok || !testimonialsRes.ok) {
          throw new Error(galleryRes.ok ? 'Testimonials failed' : 'Gallery failed');
        }

        const galleryData = await galleryRes.json();
        const testimonialsData = await testimonialsRes.json();

        setGallery(
          galleryData.data?.map((item: GalleryItem) => ({
            ...item,
            url: item.type === 'image' 
              ? `${API_BASE}${item.url}`
              : item.url
          })) || []
        );

        setTestimonials(
          testimonialsData.data?.map((testi: Testimonial) => ({
            ...testi,
            avatar: `${API_BASE}/uploads/${testi.avatar}`
          })) || []
        );

      } catch (error) {
        console.error('Fetch error:', error);
        toast.error('Gagal memuat data: ' + (error instanceof Error ? error.message : 'Unknown error'));
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const categoryData: Record<CategoryName, CategoryInfo> = {
    "MICE": {
      description: "Solusi lengkap untuk acara bisnis profesional seperti konferensi, seminar, dan pameran dengan fasilitas canggih, dukungan teknologi mutakhir, serta tim ahli yang siap memastikan acara berjalan sukses.",
      services: ["Manajemen venue", "Teknologi presentasi canggih", "Katering profesional", "Logistik acara"]
    },
    "Special Events": {
      description: "Kami menciptakan momen spesial yang tak terlupakan, mulai dari pernikahan mewah, ulang tahun eksklusif, hingga acara pribadi bertema dengan sentuhan personalisasi untuk pengalaman yang benar-benar unik.",
      services: ["Konsep tema khusus", "Venue premium & dekorasi", "Hiburan eksklusif", "Koordinator acara profesional"]
    },
    "Sports & Outdoor": {
      description: "Pengalaman team building seru di alam terbuka dengan berbagai aktivitas petualangan, olahraga tim, dan program pengembangan karyawan yang dirancang untuk meningkatkan kebersamaan dan kinerja tim.",
      services: ["Outbound & rafting", "Permainan team challenge", "Perlengkapan keselamatan lengkap", "Fasilitator profesional"]
    },
    "Awarding": {
      description: "Menyelenggarakan malam penghargaan yang megah dan berkelas, mulai dari desain piala eksklusif, tata panggung spektakuler, hingga pengalaman red carpet yang membuat setiap tamu merasa seperti bintang.",
      services: ["Desain trofi & medali", "Tata cahaya & panggung", "Red carpet experience", "Host & entertainment"]
    },
    "Familly Gathering": {
      description: "Acara kebersamaan keluarga yang hangat dan menyenangkan, dengan berbagai aktivitas seru, makanan lezat, dan dekorasi bertema untuk menciptakan kenangan indah bersama orang tercinta.",
      services: ["Fun games keluarga", "Katering spesial", "Dekorasi tematik", "Fotografi keluarga"]
    },
    "Employee Gathering": {
      description: "Program penguatan tim melalui acara karyawan yang kreatif, mulai dari company outing, tahunan gathering, hingga leadership training dengan konsep yang segar dan engaging.",
      services: ["Team building games", "Company retreat", "Leadership workshop", "Fun employee activities"]
    }
  };

  const filteredItems = activeCategory === "All" 
    ? gallery 
    : gallery.filter(item => item.category === activeCategory);

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-900 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity }}
          className="w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <div className="bg-neutral-900 text-amber-100 min-h-screen">
      <Navbar />

      <motion.section 
        ref={containerRef}
        className="relative h-screen flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0 bg-[url('/assets/bg.jpg')] bg-cover bg-center opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-900/90 via-neutral-900/50 to-amber-900/10" />
        
        <div className="relative z-10 text-center px-4 max-w-6xl">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-amber-600"
          >
            OUR <span className="text-amber-100">PORTFOLIO</span>
          </motion.h1>
        </div>
      </motion.section>

      <section className="relative py-20 px-4 max-w-7xl mx-auto">
        <motion.div
          className="mb-16 sticky top-4 z-20 bg-neutral-900/80 backdrop-blur-sm p-4 rounded-xl border border-amber-500/20"
        >
          <div className="flex flex-wrap justify-center gap-2 md:gap-3">
            {["All", ...Object.keys(categoryData)].map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(category as "All" | CategoryName)}
                className={`px-4 py-1.5 rounded-full transition-all ${
                  activeCategory === category
                    ? "bg-amber-500 text-neutral-900 font-bold"
                    : "bg-neutral-800 hover:bg-neutral-700"
                }`}
              >
                {category === "All" ? "All Events" : category}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {activeCategory !== "All" && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-12 p-6 bg-neutral-800/50 rounded-xl border border-amber-500/20"
          >
            <div>
              <h3 className="text-2xl font-bold mb-2">{activeCategory}</h3>
              <p className="mb-4 text-amber-100/80">{categoryData[activeCategory].description}</p>
              <div className="flex flex-wrap gap-2">
                {categoryData[activeCategory].services.map((service, index) => (
                  <span 
                    key={index}
                    className="px-3 py-1 bg-neutral-700/50 rounded-full text-sm"
                  >
                    {service}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredItems.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="group relative overflow-hidden rounded-xl bg-neutral-800"
            >
              {item.type === 'video' ? (
                <iframe
                  src={item.url}
                  className="w-full h-64 object-cover"
                  allowFullScreen
                />
              ) : (
                <img
                  src={item.url}
                  alt={item.description}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
                />
              )}
              
              <div className="p-4">
                <span className="inline-block bg-amber-500 text-neutral-900 px-2 py-1 rounded-full text-sm mb-2">
                  {item.category}
                </span>
                <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-amber-100/80 text-sm">{item.description}</p>
                {item.stats && (
                  <p className="mt-2 text-amber-400 text-sm">{item.stats}</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-neutral-900 to-amber-900/10">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
            Client <span className="text-amber-400">Testimonials</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((testi) => (
              <motion.div
                key={testi.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="bg-neutral-800/50 p-6 rounded-xl"
              >
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={testi.avatar}
                    alt={testi.name}
                    className="w-12 h-12 rounded-full object-cover"
                    onError={(e) => {
                      (e.currentTarget.src = '/default-avatar.png');
                    }}
                  />
                  <div>
                    <p className="font-bold">{testi.name}</p>
                    <p className="text-amber-300 text-sm">{testi.role}</p>
                  </div>
                </div>
                <p className="text-amber-100/80 italic">"{testi.message}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default GalleryPage;
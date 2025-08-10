import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { toast, Toaster } from "react-hot-toast";

interface GalleryItem {
  id: number;
  type: 'video' | 'image';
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
  icon: string;
}

type CategoryName = "MICE" | "Special Events" | "Sports & Outdoor" | "Awarding" | "Family Gathering" | "Employee Gathering";

const API_BASE = import.meta.env.VITE_API_URL;

export default function AdminDashboard() {
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeCategory, setActiveCategory] = useState<"All" | CategoryName>("All");

  // Category data
  const categoryData: Record<CategoryName, CategoryInfo> = {
    "MICE": {
      description: "Acara bisnis profesional dengan fasilitas mutakhir",
      services: ["Manajemen venue", "Teknologi presentasi", "Networking session"],
      icon: "📊"
    },
    "Special Events": {
      description: "Acara spesial dengan konsep unik",
      services: ["Dekorasi custom", "Entertainment", "Katering premium"],
      icon: "🎉"
    },
    "Sports & Outdoor": {
      description: "Aktivitas outdoor dan team building",
      services: ["Outbound training", "Paintball", "Arung jeram"],
      icon: "🏕️"
    },
    "Awarding": {
      description: "Acara penghargaan spektakuler",
      services: ["Stage design", "Lighting system", "Red carpet"],
      icon: "🏆"
    },
    "Family Gathering": {
      description: "Acara kekeluargaan penuh kehangatan",
      services: ["Family games", "Photo booth", "Kids corner"],
      icon: "👨👩👧👦"
    },
    "Employee Gathering": {
      description: "Acara karyawan untuk team building",
      services: ["Company outing", "Annual dinner", "Retreat"],
      icon: "💼"
    }
  };

  // Fetch data with proper type checking
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [galleryRes, testimonialsRes] = await Promise.all([
          fetch(`${API_BASE}/gallery.php`),
          fetch(`${API_BASE}/testimonials.php`)
        ]);
        
        if (!galleryRes.ok || !testimonialsRes.ok) {
          throw new Error('Failed to fetch data');
        }
        
        const galleryData = await galleryRes.json();
        const testimonialsData = await testimonialsRes.json();

        // Type-safe data processing
        const processGalleryData = (data: any): GalleryItem[] => {
          if (!Array.isArray(data?.data)) return [];
          return data.data.map((item: any) => ({
            ...item,
            url: item.type === 'image' ? `${API_BASE}${item.url}` : item.url
          })).filter((item: any): item is GalleryItem => (
            typeof item.id === 'number' &&
            ['video', 'image'].includes(item.type) &&
            typeof item.title === 'string' &&
            typeof item.category === 'string' &&
            typeof item.description === 'string' &&
            typeof item.url === 'string'
          ));
        };

        const processTestimonialData = (data: any): Testimonial[] => {
          if (!Array.isArray(data?.data)) return [];
          return data.data.map((testi: any) => ({
            ...testi,
            avatar: `${API_BASE}/uploads/${testi.avatar}`
          })).filter((testi: any): testi is Testimonial => (
            typeof testi.id === 'number' &&
            typeof testi.name === 'string' &&
            typeof testi.role === 'string' &&
            typeof testi.message === 'string' &&
            typeof testi.avatar === 'string'
          ));
        };

        setGallery(processGalleryData(galleryData));
        setTestimonials(processTestimonialData(testimonialsData));
      } catch (error) {
        toast.error('Gagal memuat data');
        console.error('Fetch error:', error);
      }
    };
    
    fetchData();
  }, []);

  // Gallery handlers
  const [newGalleryItem, setNewGalleryItem] = useState<Omit<GalleryItem, 'id'>>({
    type: 'image',
    title: '',
    category: 'MICE',
    description: '',
    url: '',
    highlight: false,
    stats: ''
  });

  const [galleryFile, setGalleryFile] = useState<File | null>(null);
  const [previewGalleryImage, setPreviewGalleryImage] = useState<string | null>(null);

  const handleGalleryFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      const file = e.target.files[0];
      setGalleryFile(file);
      setPreviewGalleryImage(URL.createObjectURL(file));
    }
  };

  const handleAddGallery = async () => {
    if (!newGalleryItem.title) {
      toast.error("Harap isi judul");
      return;
    }

    if (newGalleryItem.type === 'image' && !galleryFile) {
      toast.error("Harap pilih gambar");
      return;
    }

    setIsProcessing(true);
    try {
      const formData = new FormData();
      formData.append('type', newGalleryItem.type);
      formData.append('title', newGalleryItem.title);
      formData.append('category', newGalleryItem.category);
      formData.append('description', newGalleryItem.description);
      formData.append('highlight', String(newGalleryItem.highlight));
      formData.append('stats', newGalleryItem.stats || '');

      if (newGalleryItem.type === 'video') {
        formData.append('url', newGalleryItem.url);
      } else if (galleryFile) {
        formData.append('file', galleryFile);
      }

      const response = await fetch(`${API_BASE}/gallery.php`, {
        method: 'POST',
        body: formData
      });

      const result = await response.json();
      
      if (!response.ok || !result.data) {
        throw new Error(result.message || 'Gagal menambahkan item');
      }

      setGallery(prev => [...prev, {
        ...result.data,
        url: result.data.type === 'image' 
          ? `${API_BASE}/uploads/${result.data.url}`
          : result.data.url
      }]);
      
      setNewGalleryItem({
        type: 'image',
        title: '',
        category: 'MICE',
        description: '',
        url: '',
        highlight: false,
        stats: ''
      });
      setGalleryFile(null);
      setPreviewGalleryImage(null);
      toast.success("Item berhasil ditambahkan!");
    } catch (error) {
      console.error('Error:', error);
      toast.error(error instanceof Error ? error.message : "Gagal menambahkan item");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDeleteGallery = async (id: number) => {
    if (!confirm('Yakin ingin menghapus item ini?')) return;
    
    setIsProcessing(true);
    try {
      const response = await fetch(`${API_BASE}/gallery.php?id=${id}`, { 
        method: 'DELETE' 
      });
      
      const result = await response.json();
      
      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Gagal menghapus item');
      }

      setGallery(prev => prev.filter(item => item.id !== id));
      toast.success("Item berhasil dihapus!");
    } catch (error) {
      console.error('Error:', error);
      toast.error(error instanceof Error ? error.message : "Gagal menghapus item");
    } finally {
      setIsProcessing(false);
    }
  };

  // Testimonial handlers
  const [newTesti, setNewTesti] = useState<Omit<Testimonial, 'id'>>({
    name: "",
    role: "",
    avatar: "",
    message: "",
  });

  const [testimonialFile, setTestimonialFile] = useState<File | null>(null);
  const [previewTestimonialImage, setPreviewTestimonialImage] = useState<string | null>(null);

  const handleTestimonialFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      const file = e.target.files[0];
      setTestimonialFile(file);
      setPreviewTestimonialImage(URL.createObjectURL(file));
    }
  };

  const handleAddTestimonial = async () => {
    if (!newTesti.name || !newTesti.role || !newTesti.message || !testimonialFile) {
      toast.error("Harap isi semua field dan pilih foto profil!");
      return;
    }

    setIsProcessing(true);
    try {
      const formData = new FormData();
      formData.append('name', newTesti.name);
      formData.append('role', newTesti.role);
      formData.append('message', newTesti.message);
      formData.append('avatar', testimonialFile);

      // Debug: Log FormData contents
      console.log('FormData contents:');
      for (const [key, value] of formData.entries()) {
        console.log(key, value);
      }

      const response = await fetch(`${API_BASE}/testimonials.php`, {
        method: 'POST',
        body: formData,
        // JANGAN tambahkan Content-Type header untuk FormData
        // Browser akan otomatis set Content-Type dengan boundary yang tepat
      });

      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.error || 'Gagal menambahkan testimonial');
      }

      setTestimonials(prev => [...prev, {
        ...result.data,
        avatar: `${API_BASE}/uploads/${result.data.avatar}`
      }]);
      
      setNewTesti({ name: "", role: "", avatar: "", message: "" });
      setTestimonialFile(null);
      setPreviewTestimonialImage(null);
      toast.success("Testimonial berhasil ditambahkan!");
    } catch (error) {
      console.error('Error details:', error);
      toast.error(error instanceof Error ? error.message : "Gagal menambahkan testimonial");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDeleteTestimonial = async (id: number) => {
    if (!confirm('Yakin ingin menghapus testimonial ini?')) return;
    
    setIsProcessing(true);
    try {
      const response = await fetch(`${API_BASE}/testimonials.php?id=${id}`, { 
        method: 'DELETE' 
      });
      
      const result = await response.json();
      
      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Gagal menghapus testimonial');
      }

      setTestimonials(prev => prev.filter(item => item.id !== id));
      toast.success("Testimonial berhasil dihapus!");
    } catch (error) {
      console.error('Error:', error);
      toast.error(error instanceof Error ? error.message : "Gagal menghapus testimonial");
    } finally {
      setIsProcessing(false);
    }
  };

  // Filter items
  const filteredItems = activeCategory === "All" 
    ? gallery 
    : gallery.filter(item => item.category === activeCategory);

  return (
    <div className="p-4 max-w-3xl mx-auto min-h-screen text-white bg-gray-900">
      <Toaster position="top-center" toastOptions={{
        style: { background: '#1f2937', color: '#fff' }
      }} />

      {/* Header */}
      <header className="mb-12 text-center">
        <h1 className="text-3xl font-bold py-6 bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
          Admin Dashboard
        </h1>
      </header>

      {/* Filter Kategori */}
      <section className="mb-8 p-6 rounded-2xl bg-gray-800/50 border border-gray-700">
        <h2 className="text-xl font-bold mb-4">Filter Kategori</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveCategory("All")}
            className={`p-3 rounded-lg text-sm ${
              activeCategory === "All" 
                ? "bg-amber-500 text-gray-900 font-bold" 
                : "bg-gray-700 hover:bg-gray-600"
            }`}
          >
            Semua Kategori
          </motion.button>
          
          {Object.entries(categoryData).map(([category, info]) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(category as CategoryName)}
              className={`p-3 rounded-lg flex items-center gap-2 text-sm ${
                activeCategory === category
                  ? "bg-amber-500 text-gray-900 font-bold"
                  : "bg-gray-700 hover:bg-gray-600"
              }`}
            >
              <span>{info.icon}</span>
              {category}
            </motion.button>
          ))}
        </div>
      </section>

      {/* Gallery Section */}
      <section className="mb-12 p-6 rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700">
        <h2 className="text-xl font-bold mb-6 flex items-center gap-3">
          <span className="w-3 h-6 bg-amber-500 rounded-full" />
          Kelola Galeri
        </h2>
        
        {/* Form Tambah Gallery */}
        <div className="flex flex-col gap-4 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <select
              value={newGalleryItem.type}
              onChange={(e) => setNewGalleryItem(prev => ({ 
                ...prev, 
                type: e.target.value as 'video' | 'image' 
              }))}
              className="p-4 rounded-xl bg-gray-700 border-2 border-gray-600"
            >
              <option value="image">Gambar</option>
              <option value="video">Video</option>
            </select>

            <select
              value={newGalleryItem.category}
              onChange={(e) => setNewGalleryItem(prev => ({ 
                ...prev, 
                category: e.target.value as CategoryName
              }))}
              className="p-4 rounded-xl bg-gray-700 border-2 border-gray-600"
            >
              {Object.keys(categoryData).map((category) => (
                <option key={category} value={category}>
                  {categoryData[category as CategoryName].icon} {category}
                </option>
              ))}
            </select>

            <input
              type="text"
              placeholder="Judul"
              value={newGalleryItem.title}
              onChange={(e) => setNewGalleryItem(prev => ({ 
                ...prev, 
                title: e.target.value 
              }))}
              className="p-4 rounded-xl bg-gray-700 border-2 border-gray-600"
            />

            {newGalleryItem.type === 'video' ? (
              <input
                type="url"
                placeholder="URL Video (YouTube, Vimeo, etc)"
                value={newGalleryItem.url}
                onChange={(e) => setNewGalleryItem(prev => ({ 
                  ...prev, 
                  url: e.target.value 
                }))}
                className="p-4 rounded-xl bg-gray-700 border-2 border-gray-600"
              />
            ) : (
              <div className="p-4 rounded-xl bg-gray-700 border-2 border-gray-600">
                <label className="block mb-2 text-sm">Upload Gambar</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleGalleryFileChange}
                  className="w-full text-sm"
                />
                {previewGalleryImage && (
                  <div className="mt-2">
                    <img 
                      src={previewGalleryImage} 
                      alt="Preview" 
                      className="h-20 object-cover rounded" 
                    />
                  </div>
                )}
              </div>
            )}

            <textarea
              placeholder="Deskripsi"
              value={newGalleryItem.description}
              onChange={(e) => setNewGalleryItem(prev => ({ 
                ...prev, 
                description: e.target.value 
              }))}
              className="md:col-span-2 p-4 rounded-xl bg-gray-700 border-2 border-gray-600 h-32"
            />
          </div>

          <button
            onClick={handleAddGallery}
            disabled={isProcessing}
            className="w-full py-4 px-6 bg-amber-500 hover:bg-amber-600 rounded-xl font-bold transition-all"
          >
            {isProcessing ? 'Memproses...' : 'Tambah Item'}
          </button>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {filteredItems.map((item) => (
            <motion.div 
              key={item.id}
              className="relative group aspect-square rounded-xl overflow-hidden"
              whileHover={{ scale: 1.05 }}
            >
              {item.type === 'video' ? (
                <div className="w-full h-full bg-gray-700 flex items-center justify-center">
                  <iframe
                    src={item.url}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <img
                  src={item.url}
                  alt={item.description}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/default-image.png';
                  }}
                />
              )}
              
              <button
                onClick={() => handleDeleteGallery(item.id)}
                className="absolute top-2 right-2 bg-red-500 p-2 rounded-full hover:bg-red-600 transition-all"
              >
                🗑️
              </button>
              
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                <h3 className="font-bold">{item.title}</h3>
                <p className="text-sm">{item.description}</p>
                <p className="text-xs text-amber-400 mt-1">
                  {categoryData[item.category as CategoryName]?.icon} {item.category}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="p-6 rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-gray-700">
        <h2 className="text-xl font-bold mb-6 flex items-center gap-3">
          <span className="w-3 h-6 bg-amber-500 rounded-full" />
          Kelola Testimonial
        </h2>

        <div className="flex flex-col gap-4 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Nama Lengkap"
              value={newTesti.name}
              onChange={(e) => setNewTesti(prev => ({ 
                ...prev, 
                name: e.target.value 
              }))}
              className="p-4 rounded-xl bg-gray-700 border-2 border-gray-600"
            />
            
            <input
              type="text"
              placeholder="Posisi/Jabatan"
              value={newTesti.role}
              onChange={(e) => setNewTesti(prev => ({ 
                ...prev, 
                role: e.target.value 
              }))}
              className="p-4 rounded-xl bg-gray-700 border-2 border-gray-600"
            />
            
            <div className="p-4 rounded-xl bg-gray-700 border-2 border-gray-600">
              <label className="block mb-2 text-sm">Upload Foto Profil</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleTestimonialFileChange}
                className="w-full text-sm"
              />
              {previewTestimonialImage && (
                <div className="mt-2">
                  <img 
                    src={previewTestimonialImage} 
                    alt="Preview" 
                    className="h-20 w-20 object-cover rounded-full" 
                  />
                </div>
              )}
            </div>
            
            <textarea
              placeholder="Testimoni"
              value={newTesti.message}
              onChange={(e) => setNewTesti(prev => ({ 
                ...prev, 
                message: e.target.value 
              }))}
              className="md:col-span-2 p-4 rounded-xl bg-gray-700 border-2 border-gray-600 h-32"
            />
          </div>

          <button
            onClick={handleAddTestimonial}
            disabled={isProcessing}
            className="w-full py-4 px-6 bg-amber-500 hover:bg-amber-600 rounded-xl font-bold transition-all"
          >
            {isProcessing ? 'Memproses...' : 'Tambah Testimonial'}
          </button>
        </div>

        {/* Testimonial List */}
        <div className="space-y-4">
          {testimonials.map((testi) => (
            <motion.div 
              key={testi.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="relative bg-gray-700 p-4 rounded-xl"
            >
              <button
                onClick={() => handleDeleteTestimonial(testi.id)}
                className="absolute top-2 right-2 bg-red-500 p-2 rounded-full hover:bg-red-600 transition-all"
              >
                🗑️
              </button>
              
              <div className="flex gap-4 items-start">
                <img
                  src={testi.avatar}
                  alt={testi.name}
                  className="w-14 h-14 rounded-xl object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/default-avatar.png';
                  }}
                />
                <div>
                  <h3 className="font-bold">{testi.name}</h3>
                  <p className="text-amber-400 text-sm">{testi.role}</p>
                  <p className="mt-2">"{testi.message}"</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Link } from "react-router-dom";

const Gallery = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  type SizeOption = 'small' | 'medium' | 'large';

  const isSizeOption = (size: string): size is SizeOption => {
    return ['small', 'medium', 'large'].includes(size);
  };

  const getSizeClass = (size: SizeOption) => {
    switch (size) {
      case 'small':
        return 'col-span-1 row-span-1';
      case 'medium':
        return 'col-span-1 row-span-2';
      case 'large':
        return 'col-span-2 row-span-2';
      default:
        return 'col-span-1 row-span-1';
    }
  };

  const galleryItems = [
    {
      type: 'video',
      title: 'Grand Expo 2023',
      category: 'Exhibition',
      url: 'https://www.youtube.com/embed/ZwwrzqkIk_0',
      size: 'large',
    },
    {
      type: 'image',
      title: 'Award Ceremony',
      category: 'Corporate',
      url: '/assets/images/award1.jpg',
      size: 'large',
    },
    {
      type: 'image',
      title: 'Tech Conference',
      category: 'Conference',
      url: '/assets/images/award2.jpg',
      size: 'medium',
    },
    {
      type: 'video',
      title: 'Team Building',
      category: 'Outdoor',
      url: 'https://www.youtube.com/embed/7jhpoK5IpMc',
      size: 'medium',
    },
    {
      type: 'image',
      title: 'Custom Booth',
      category: 'Design',
      url: '/assets/images/booth1.jpg',
      size: 'large',
    },
    {
      type: 'image',
      title: 'Lunar Festival',
      category: 'Cultural',
      url: '/assets/images/imlek2.jpg',
      size: 'medium',
    },
    {
      type: 'image',
      title: 'Lunar Festival',
      category: 'Cultural',
      url: '/assets/images/imlek2.jpg',
      size: 'small',
    },
    {
      type: 'image',
      title: 'Lunar Festival',
      category: 'Cultural',
      url: '/assets/images/imlek2.jpg',
      size: 'small',
    },
    {
      type: 'image',
      title: 'Product Launch',
      category: 'Production',
      url: '/assets/images/booth2.jpg',
      size: 'large',
    },
    {
      type: 'video',
      title: 'Annual Meeting',
      category: 'Corporate',
      url: 'https://www.youtube.com/embed/example2',
      size: 'medium',
    },
    {
      type: 'image',
      title: 'Lunar Fest',
      category: 'Entertainment',
      url: '/assets/images/special3.jpg',
      size: 'large',
    },
    {
      type: 'image',
      title: 'Lunar Fest',
      category: 'Entertainment',
      url: '/assets/images/soa3.jpg',
      size: 'medium',
    },
    {
      type: 'image',
      title: 'Lunar Fest',
      category: 'Entertainment',
      url: '/assets/images/soa1.jpg',
      size: 'small',
    },
    {
      type: 'image',
      title: 'Lunar Fest',
      category: 'Entertainment',
      url: '/assets/images/soa2.jpg',
      size: 'small',
    },
  ];

  return (
    <section ref={ref} className="py-12 px-4 bg-neutral-900">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="mb-8 text-center"
        >
          <h2 className="text-3xl font-bold text-white mb-1">Event Portfolio</h2>
          <p className="text-neutral-400 text-sm">Our best moments collection</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[100px] gap-2">
          {galleryItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: index * 0.1 }}
              className={`relative overflow-hidden rounded-lg ${
                isSizeOption(item.size) ? getSizeClass(item.size) : ''
              }`}
            >
              <div className="absolute inset-0 w-full h-full">
                {item.type === 'video' ? (
                  <iframe
                    className="w-full h-full object-cover"
                    src={item.url}
                    title={item.title}
                    allowFullScreen
                  />
                ) : (
                  <img
                    src={item.url}
                    alt={item.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                )}
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-2">
                <div>
                  <span className="inline-block px-2 py-1 bg-amber-500 text-neutral-900 text-xs font-bold rounded mb-1">
                    {item.category}
                  </span>
                  <h3 className="text-xs font-bold text-white truncate">{item.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="flex justify-center mt-8"
        >
          <Link
            to="/gallery"
            className="px-6 py-2 bg-amber-500 hover:bg-amber-600 text-neutral-900 font-medium text-sm transition-colors"
          >
            Check Our Gallery
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Gallery;

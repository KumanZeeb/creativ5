import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const BoothProduction = () => {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true
  });

  // Data booth dengan gambar lokal
  const boothData = [
    {
      id: 1,
      title: "Luxury Brand Pavilion",
      desc: "Custom-designed premium exhibition spaces",
      img: "/assets/images/booth1.jpg"
    },
    {
      id: 2,
      title: "Modular Booth Systems",
      desc: "Flexible and reusable booth solutions",
      img: "/assets/images/booth2.jpg"
    },
    {
      id: 3,
      title: "Interactive Displays",
      desc: "Engaging digital integration",
      img: "/assets/images/booth3.jpg"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section id="booth" className="relative py-20 px-4 bg-neutral-900 border-t border-amber-500/10 overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/concrete-wall.png')]" />
      
      <motion.div 
        ref={ref}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={containerVariants}
        className="max-w-7xl mx-auto relative z-10"
      >
        <motion.div variants={itemVariants}>
          <h2 className="text-4xl font-sans font-bold text-center text-amber-400 mb-4">
            <span className="text-amber-100/80 font-light block text-xl mb-2 tracking-wider">
              EXHIBITION EXCELLENCE
            </span>
            Booth Production
          </h2>
        </motion.div>

        <motion.div variants={itemVariants}>
          <p className="max-w-2xl mx-auto text-center text-amber-100/70 mb-12">
            Crafting immersive brand experiences through premium exhibition spaces
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {boothData.map((booth) => (
            <motion.div 
              key={booth.id}
              variants={itemVariants}
              className="group relative overflow-hidden rounded-lg aspect-[16/9] hover:shadow-xl hover:shadow-amber-500/10 transition-all"
            >
              <img
                src={booth.img}
                alt={booth.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  e.currentTarget.src = "/fallback-image.jpg"; // Fallback jika gambar error
                }}
              />
              
              {/* Gradient overlay with animated elements */}
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/90 via-neutral-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <div className="relative">
                  <div className="absolute -top-4 -left-4 w-8 h-8 bg-amber-400/20 rounded-full filter blur-lg" />
                  <h3 className="text-amber-50 font-sans text-xl mb-2 relative">
                    {booth.title}
                  </h3>
                </div>
                <p className="text-amber-100/70 text-sm">{booth.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          variants={itemVariants}
          className="text-center mt-12"
        >
          <motion.button 
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-neutral-900 font-medium tracking-wider rounded-sm hover:from-amber-600 hover:to-amber-700 transition-all shadow-lg hover:shadow-amber-500/30 relative overflow-hidden"
          >
            <span className="relative z-10">REQUEST PORTFOLIO</span>
            <div className="absolute inset-0 bg-gradient-to-r from-amber-400/20 to-transparent opacity-0 hover:opacity-100 transition-opacity" />
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Animated light streaks */}
      <div className="absolute inset-0 overflow-hidden z-0">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1/3 h-full bg-gradient-to-r from-amber-500/10 to-transparent opacity-20"
            style={{
              left: `${i * 33}%`,
              animation: `slide 8s ${i * 2}s infinite linear`,
              transform: 'rotate(20deg)'
            }}
          />
        ))}
      </div>

      <style>{`
        @keyframes slide {
          0% { transform: rotate(20deg) translateX(-100%); }
          100% { transform: rotate(20deg) translateX(100%); }
        }
      `}</style>
    </section>
  );
};

export default BoothProduction;
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const About = () => {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <section id="about" className="relative py-20 px-4 bg-neutral-900 border-t border-amber-500/10 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 opacity-10 bg-[url('/grid-pattern.svg')] bg-cover" />
      <div className="absolute right-0 top-1/2 w-1/3 h-96 bg-gradient-radial from-amber-500/10 to-transparent blur-3xl -translate-y-1/2" />

      <motion.div 
        ref={ref}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={containerVariants}
        className="max-w-7xl mx-auto relative z-10"
      >
        {/* Header Section */}
        <motion.div variants={itemVariants} className="text-center mb-16">
          <span className="text-amber-500/80 font-light uppercase tracking-wider block mb-4">
            Our Journey
          </span>
          <h2 className="text-4xl md:text-5xl font-sans font-bold text-amber-500 mb-6">
            Membangun <span className="text-amber-100">Pengalaman</span> 
            <br className="hidden md:block" /> yang Berkesan
          </h2>
          
          <motion.p 
            variants={itemVariants}
            className="max-w-3xl mx-auto text-lg md:text-xl text-amber-100/80 leading-relaxed"
          >
            Sejak 2019, kami telah menghadirkan lebih dari 50+ acara spesial dengan dedikasi penuh pada kreativitas dan inovasi. Setiap acara adalah cerita unik yang kami rangkai dengan detail sempurna.
          </motion.p>
        </motion.div>

        {/* Visi Misi Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* Visi Card */}
          <motion.div 
            variants={itemVariants}
            className="md:col-span-2 group relative bg-neutral-800/50 p-8 rounded-2xl border border-amber-500/10 hover:border-amber-500/30 transition-all duration-500"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-amber-500/10 rounded-lg">
                  <svg className="w-8 h-8 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-sans font-medium text-amber-300">Visi Kami</h3>
              </div>
              <p className="text-amber-100/80 leading-relaxed">
                Menjadi pionir dalam industri event organizer dengan menghadirkan pengalaman tak terlupakan melalui inovasi berkelanjutan, kreativitas tanpa batas, dan layanan premium yang menjadi standar industri.
              </p>
            </div>
          </motion.div>

          {/* Misi Cards */}
          <div className="space-y-8">
            {[1, 2].map((item, idx) => (
              <motion.div 
                key={idx}
                variants={itemVariants}
                className="group relative bg-neutral-800/50 p-6 rounded-xl border border-amber-500/10 hover:border-amber-500/30 transition-all duration-500"
              >
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-amber-500/10 rounded-md">
                    <span className="text-amber-500 font-bold text-xl">0{idx + 1}</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-sans font-medium text-amber-300 mb-2">Misi {item}</h4>
                    <p className="text-amber-100/80 text-sm leading-relaxed">
                      {item === 1 
                        ? "Menciptakan acara unik dengan pendekatan holistik, memadukan teknologi mutakhir dan sentuhan personal untuk pengalaman yang menginspirasi."
                        : "Membangun kemitraan jangka panjang melalui komunikasi transparan dan solusi kreatif yang melebihi ekspektasi klien."}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Achievement Stats */}
        <motion.div 
          variants={itemVariants}
          className="grid md:grid-cols-4 gap-6 mt-16"
        >
          {[
            { value: '3+', label: 'Tahun Pengalaman' },
            { value: '50+', label: 'Acara Terselenggara' },
            { value: '98%', label: 'Kepuasan Klien' }
          ].map((stat, idx) => (
            <div key={idx} className="p-6 bg-neutral-800/30 rounded-xl border border-amber-500/10">
              <div className="text-3xl font-bold text-amber-500 mb-2">{stat.value}</div>
              <div className="text-sm text-amber-100/70">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default About;
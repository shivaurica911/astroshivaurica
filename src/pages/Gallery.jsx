import { motion } from 'framer-motion';
import { Camera, Sparkles, Clock, ArrowRight } from 'lucide-react';

const Gallery = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#fdf6f2] to-[#fef9f7] py-12 px-4">
      <motion.div 
        className="text-center max-w-3xl mx-auto w-full"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Animated Background Elements */}
        <motion.div 
          className="absolute top-1/4 left-1/4 w-40 h-40 rounded-full bg-[#f8e9e5] -z-10"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div 
          className="absolute bottom-1/4 right-1/4 w-60 h-60 rounded-full bg-[#f0d9d2] -z-10"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />

        <motion.div 
          className="relative bg-white/80 backdrop-blur-sm p-8 md:p-12 rounded-2xl border border-[#f5e0d9] shadow-lg overflow-hidden"
          variants={item}
        >
          {/* Floating Elements */}
          <motion.div
            className="absolute -top-10 -right-10 text-[#d38f7c] opacity-20"
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <Sparkles size={120} />
          </motion.div>

          <motion.div
            className="absolute -bottom-10 -left-10 text-[#d38f7c] opacity-10"
            animate={{
              rotate: -360,
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <Sparkles size={150} />
          </motion.div>

          <motion.div 
            className="relative z-10"
            variants={item}
          >
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-[#f8e9e5] to-[#f5e0d9] mb-6 mx-auto">
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Camera className="w-12 h-12 text-[#d38f7c]" />
              </motion.div>
            </div>

            <motion.h1 
              className="font-['DM_Serif_Display'] text-4xl md:text-5xl text-[#3a2a22] mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Our Gallery is Coming Soon
            </motion.h1>

            <motion.p 
              className="text-[#5b4c42] text-lg mb-8 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              We're capturing beautiful moments to share with you. Our spiritual journey will be revealed soon.
            </motion.p>

            <motion.div 
              className="relative max-w-md mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <div className="flex flex-col sm:flex-row gap-3">
                <input 
                  type="email" 
                  placeholder="Your email address" 
                  className="flex-1 px-6 py-3 rounded-full border border-[#f0d9d2] focus:outline-none focus:ring-2 focus:ring-[#d38f7c] text-[#3a2a22] placeholder-[#a08b82]"
                />
                <motion.button 
                  className="bg-gradient-to-r from-[#d38f7c] to-[#c07f6d] text-white font-medium px-8 py-3 rounded-full whitespace-nowrap shadow-md hover:shadow-lg hover:shadow-[#d38f7c]/30 transition-all"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="flex items-center justify-center gap-2">
                    <span>Notify Me</span>
                    <motion.span
                      animate={{ x: [0, 4, 0] }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <ArrowRight size={18} />
                    </motion.span>
                  </span>
                </motion.button>
              </div>
            </motion.div>

            <motion.div 
              className="mt-8 flex items-center justify-center gap-2 text-[#a08b82]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <Clock size={16} />
              <span>Launching soon</span>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Gallery;
import React from "react";
import { motion } from "framer-motion";
import { Clock, Sparkles } from "lucide-react";

const PremiumIndex = () => {
  return (
    <div className="px-4 py-12 md:px-8 lg:px-16">
      <div className="max-w-4xl mx-auto min-h-[60vh] flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center w-full"
        >
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-purple-500/30 to-cyan-500/30 flex items-center justify-center border-2 border-purple-400/50">
                <Clock className="w-16 h-16 text-purple-300 animate-pulse" />
              </div>
              <div className="absolute -top-2 -right-2">
                <Sparkles className="w-8 h-8 text-cyan-400 animate-pulse" />
              </div>
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-cyan-400 to-purple-400">
            Pricing Coming Soon
          </h1>
          
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto mb-8" />
          
          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-8 font-sans">
            We&apos;re working hard to bring you amazing pricing plans with exclusive features. 
            Stay tuned for updates!
          </p>
          
          <div className="bg-gradient-to-br from-purple-900/30 to-cyan-900/30 border border-purple-500/30 rounded-3xl p-8 md:p-12 backdrop-blur-sm max-w-2xl mx-auto">
            <p className="text-gray-200 text-base md:text-lg leading-relaxed font-sans">
              Our pricing plans will include premium features, exclusive content, and special benefits 
              for our community. We&apos;ll notify you as soon as they&apos;re available!
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PremiumIndex;
'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, ZoomOut, ChevronLeft, ChevronRight } from 'lucide-react';

interface LightboxProps {
  images: string[];
  initialIndex?: number;
  isOpen: boolean;
  onClose: () => void;
}

const Lightbox: React.FC<LightboxProps> = ({ images, initialIndex = 0, isOpen, onClose }) => {
  const [index, setIndex] = useState(initialIndex);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    if (isOpen) {
      setIndex(initialIndex);
      setScale(1);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen, initialIndex]);

  const next = () => setIndex((prev) => (prev + 1) % images.length);
  const prev = () => setIndex((prev) => (prev - 1 + images.length) % images.length);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center"
        >
          <button onClick={onClose} className="absolute top-6 right-6 text-white/80 hover:text-white">
            <X className="w-7 h-7" />
          </button>

          {/* Image */}
          <div className="relative max-w-5xl w-full px-6">
            <motion.img
              key={index}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              src={images[index]}
              alt={`Artwork ${index + 1}`}
              style={{ transform: `scale(${scale})` }}
              className="w-full max-h-[80vh] object-contain select-none"
            />
          </div>

          {/* Controls */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center space-x-3">
            <button onClick={() => setScale((s) => Math.min(3, parseFloat((s + 0.25).toFixed(2))))} className="px-3 py-2 bg-white/10 text-white rounded hover:bg-white/20">
              <ZoomIn className="w-5 h-5" />
            </button>
            <button onClick={() => setScale((s) => Math.max(1, parseFloat((s - 0.25).toFixed(2))))} className="px-3 py-2 bg-white/10 text-white rounded hover:bg-white/20">
              <ZoomOut className="w-5 h-5" />
            </button>
          </div>

          {/* Arrows */}
          {images.length > 1 && (
            <>
              <button onClick={prev} className="absolute left-6 top-1/2 -translate-y-1/2 text-white/80 hover:text-white">
                <ChevronLeft className="w-8 h-8" />
              </button>
              <button onClick={next} className="absolute right-6 top-1/2 -translate-y-1/2 text-white/80 hover:text-white">
                <ChevronRight className="w-8 h-8" />
              </button>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Lightbox;


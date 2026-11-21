'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { X, Sparkles } from 'lucide-react';

const launches = [
  {
    name: 'Himayu Shilajeet Capsule',
    subtitle: '45 Capsules · Pure Himalayan Shilajeet',
    desc: 'Strength, stamina & immunity booster — our boldest launch yet.',
    image: '/shilajeet.jpg',
    link: '/medicines/shilajeet-capsule',
    newest: true,
  },
  {
    name: 'Himayu Neurojoint Care',
    subtitle: '60 Capsules · Ayurvedic Proprietary',
    desc: 'For arthritis, joint pain, paralysis, neuropathic pain, cervical & lumbar spondylosis.',
    image: '/neurojoint.png',
    link: '/products/himayu-pilolin-capsule',
  },
  {
    name: 'Himayu Basti Kalpa Churna',
    subtitle: '250g · Ayurvedic Proprietary',
    desc: 'Classical eight-herb formula for swelling, inflammation and Vataj disorders.',
    image: '/bastikalpa.jpeg',
    link: '/products/himayu-basti-kalpa-churna',
  },
];

export default function NewLaunchPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setOpen(true), 800);
    return () => clearTimeout(timer);
  }, []);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={() => setOpen(false)}
      />

      {/* Modal */}
      <div className="relative bg-[#fdfbf7] rounded-2xl sm:rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden animate-fade-in-up">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#1a3a2a] to-[#2e5c3e] px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-[#c8a87a] flex-shrink-0" />
            <span className="text-white font-bold text-base sm:text-lg tracking-wide truncate">New Launches</span>
            <span className="bg-[#c8a87a] text-[#1a3a2a] text-xs font-bold px-2 py-0.5 rounded-full flex-shrink-0">2026</span>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors border border-white/30"
            aria-label="Close"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Newest launch — bold feature banner */}
        {launches.filter((p) => p.newest).map((p) => (
          <div
            key={p.name}
            className="relative bg-gradient-to-r from-[#1a0f00] via-[#3d1a00] to-[#1a0f00] px-4 sm:px-6 py-5 sm:py-6 flex flex-col sm:flex-row items-center gap-4 sm:gap-6 overflow-hidden"
          >
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#ff6b00]/30 rounded-full blur-3xl pointer-events-none" />
            <div className="relative w-24 h-24 sm:w-32 sm:h-32 flex-shrink-0">
              <Image src={p.image} alt={p.name} fill className="object-contain drop-shadow-lg" />
            </div>
            <div className="relative flex-1 text-center sm:text-left">
              <span className="inline-block bg-gradient-to-r from-[#ff6b00] to-[#ffb703] text-[#1a0f00] text-[11px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wide mb-2">
                🔥 Newest Launch
              </span>
              <p className="font-extrabold text-white text-lg leading-snug">{p.name}</p>
              <p className="text-xs text-[#ffb703] font-bold mt-0.5">{p.subtitle}</p>
              <p className="text-sm text-white/70 mt-1.5 leading-relaxed">{p.desc}</p>
            </div>
            <Link
              href={p.link}
              onClick={() => setOpen(false)}
              className="relative flex-shrink-0 bg-gradient-to-r from-[#ff6b00] to-[#ffb703] text-[#1a0f00] text-sm font-extrabold px-6 py-2.5 rounded-full hover:brightness-110 transition-all shadow-lg shadow-[#ff6b00]/30"
            >
              Explore Now →
            </Link>
          </div>
        ))}

        {/* Other launches */}
        <div className="grid sm:grid-cols-2 gap-0 divide-y sm:divide-y-0 sm:divide-x divide-[#e8e0d0]">
          {launches.filter((p) => !p.newest).map((p) => (
            <div key={p.name} className="p-4 sm:p-6 flex flex-col items-center text-center gap-3 sm:gap-4">
              <div className="relative w-28 h-28 sm:w-36 sm:h-36 flex-shrink-0">
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  className="object-contain drop-shadow-lg"
                />
              </div>
              <div>
                <p className="font-bold text-[#2c2c2c] text-base leading-snug">{p.name}</p>
                <p className="text-xs text-[#4a7c59] font-medium mt-0.5">{p.subtitle}</p>
                <p className="text-sm text-[#888] mt-2 leading-relaxed">{p.desc}</p>
              </div>
              {p.link ? (
                <Link
                  href={p.link}
                  onClick={() => setOpen(false)}
                  className="mt-auto bg-[#4a7c59] text-white text-sm font-semibold px-6 py-2.5 rounded-full hover:bg-[#3a6347] transition-colors"
                >
                  Shop Now →
                </Link>
              ) : (
                <span className="mt-auto bg-[#f0ebe0] text-[#888] text-sm font-medium px-6 py-2.5 rounded-full">
                  Coming Soon
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="border-t border-[#e8e0d0] px-6 py-3 flex items-center justify-between">
          <p className="text-xs text-[#aaa]">New arrivals from Himayu Care</p>
          <button
            onClick={() => setOpen(false)}
            className="text-xs text-[#888] hover:text-[#4a7c59] transition-colors"
          >
            Close
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.35s ease-out both;
        }
      `}</style>
    </div>
  );
}

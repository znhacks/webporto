"use client";

import { useEffect } from "react";
import { BadgeCheck, Printer, X } from "lucide-react";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-3xl max-h-[90vh] bg-[#051424] border border-white/15 rounded-2xl shadow-2xl overflow-y-auto flex flex-col text-[#d4e4fa]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Sticky Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between p-6 bg-[#0d1c2d]/90 backdrop-blur-xl border-b border-white/10">
          <div className="flex items-center gap-3">
            <BadgeCheck className="w-6 h-6 text-titanium-400" />
            <div>
              <h2 className="text-xl font-bold text-white leading-tight">
                Curriculum Vitae / Resume
              </h2>
              <p className="font-mono text-xs text-[#958da1]">
                Ordi Kurniawan &bull; Systems &amp; Game Engineer
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-lg bg-[#6d28d9] text-white font-mono text-xs hover:bg-[#7331df] transition-colors flex items-center gap-1.5"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / Save
            </button>
            <button
              onClick={onClose}
              className="p-2 text-[#ccc3d7] hover:text-white rounded-lg hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Resume Content Sheet */}
        <div className="p-6 sm:p-8 space-y-8 print:p-0 print:text-black">
          {/* Header Info */}
          <div className="border-b border-white/10 pb-6 flex flex-col sm:flex-row justify-between sm:items-end gap-4">
            <div>
              <h1 className="text-3xl font-extrabold text-white">Ordi Kurniawan</h1>
              <p className="font-mono text-sm text-titanium-400 mt-1">
                Full-Stack &amp; Game Engineer
              </p>
              <p className="text-xs text-[#ccc3d7] mt-2 flex flex-wrap items-center gap-1.5 font-mono">
                <a
                  href="https://ordikurniawan.is-a.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-titanium-400 hover:text-white underline underline-offset-2 decoration-titanium-500 hover:decoration-white transition-colors"
                >
                  ordikurniawan.is-a.dev
                </a>
                <span className="text-white/30">•</span>
                <a
                  href="https://github.com/znhacks"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-titanium-400 hover:text-white underline underline-offset-2 decoration-titanium-500 hover:decoration-white transition-colors"
                >
                  github.com/znhacks
                </a>
                <span className="text-white/30">•</span>
                <a
                  href="https://www.linkedin.com/in/ordi-kurniawan-2869193bb"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-titanium-400 hover:text-white underline underline-offset-2 decoration-titanium-500 hover:decoration-white transition-colors"
                >
                  LinkedIn
                </a>
                <span className="text-white/30">•</span>
                <a
                  href="mailto:ordikurniawan.devs@gmail.com"
                  className="text-titanium-400 hover:text-white underline underline-offset-2 decoration-titanium-500 hover:decoration-white transition-colors"
                >
                  ordikurniawan.devs@gmail.com
                </a>
              </p>
            </div>

            <div className="font-mono text-xs text-[#958da1] text-left sm:text-right">
              <span>Location: Indonesia</span>
              <br />
              <span>Status: Available for hire &amp; contracts</span>
            </div>
          </div>

          {/* Executive Summary */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-titanium-400 mb-2">
              Executive Summary
            </h3>
            <p className="text-sm text-titanium-200 leading-relaxed">
              Full-stack software and game engineer specializing in Next.js web applications, Flutter mobile apps, Supabase cloud backends, and Godot indie game development. Architected Jurnal Mengajar &amp; JM-Panel, a multi-school platform with row-level security and automated exports, and won Micro Jam 065 (#1 Made with Ziva, #4 Overall) with Bocah Fishing.
            </p>
          </div>

          {/* Key Projects */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-titanium-400 mb-4">
              Key Projects &amp; Repositories
            </h3>

            <div className="space-y-4 font-normal">
              <div className="bg-surface p-4 rounded-xl border border-line">
                <div className="flex justify-between items-start">
                  <h4 className="text-base font-bold text-white">
                    Jurnal Mengajar &amp; JM-Panel
                  </h4>
                  <span className="font-mono text-xs text-titanium-400">
                    2024 - Present
                  </span>
                </div>
                <p className="text-xs font-mono text-titanium-400 mt-0.5">
                  Flutter &bull; Next.js &bull; Supabase &bull; SQL RLS Security
                </p>
                <ul className="text-xs text-titanium-200 mt-2 list-disc list-inside space-y-1">
                  <li>Built complete multi-tenant teacher journal system with 9 Repository abstractions and a Next.js admin panel.</li>
                  <li>Implemented Supabase row-level security (RLS) and real-time synchronization.</li>
                  <li>Automated report exports, period schedules, and attendance logs.</li>
                </ul>
              </div>

              <div className="bg-surface p-4 rounded-xl border border-line">
                <div className="flex justify-between items-start">
                  <h4 className="text-base font-bold text-white">
                    Bocah Fishing
                  </h4>
                  <span className="font-mono text-xs text-titanium-400">
                    2026
                  </span>
                </div>
                <p className="text-xs font-mono text-titanium-400 mt-0.5">
                  Godot Engine &bull; GDScript &bull; HTML5 &bull; Micro Jam 065 (#1 Ziva, #4 Overall)
                </p>
                <ul className="text-xs text-titanium-200 mt-2 list-disc list-inside space-y-1">
                  <li>Designed and shipped a nocturnal fishing game with the &ldquo;Everything is Bait!&rdquo; chain mechanic.</li>
                  <li>Implemented dynamic day/night cycle, species almanac, and browser-ready HTML5 export.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Technical Skills */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-titanium-400 mb-3">
              Technical Skill Set
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
              <div className="bg-surface-raised p-3 rounded-lg border border-line text-titanium-50">
                <span className="text-titanium-400 block text-[10px]">WEB &amp; MOBILE</span>
                Next.js, React, TypeScript, Tailwind CSS, Flutter, Dart
              </div>
              <div className="bg-surface-raised p-3 rounded-lg border border-line text-titanium-50">
                <span className="text-titanium-400 block text-[10px]">BACKEND &amp; DB</span>
                Supabase, SQL RLS, PostgreSQL
              </div>
              <div className="bg-surface-raised p-3 rounded-lg border border-line text-titanium-50">
                <span className="text-titanium-400 block text-[10px]">GAME ENGINES</span>
                Godot Engine, Ren&apos;Py, Luau / Roblox
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 bg-surface border-t border-line flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 min-h-[44px] rounded-md bg-surface border border-line-strong text-titanium-200 font-mono text-xs hover:text-titanium-50 hover:border-titanium-400 transition-colors cursor-pointer"
          >
            Close Window
          </button>
        </div>
      </div>
    </div>
  );
}

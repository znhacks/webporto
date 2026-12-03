"use client";

import { useEffect, useState } from "react";
import { Command } from "cmdk";
import {
  ArrowUpRight,
  Copy,
  FolderKanban,
  Home,
  Languages,
  Mail,
  Search,
  Trophy,
  User,
  Volume2,
  VolumeX,
} from "lucide-react";
import { toast } from "sonner";
import { useLanguage } from "../context/LanguageContext";
import { useMusic } from "../context/MusicContext";
import { usePageTransition } from "../context/TransitionContext";

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const { lang, toggleLang } = useLanguage();
  const { isPlaying, togglePlay, trackName } = useMusic();
  const { navigateWithTransition } = usePageTransition();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    const onOpenEvent = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onOpenEvent);
    };
  }, []);

  if (!open) return null;

  const runAction = (fn: () => void) => {
    setOpen(false);
    fn();
  };

  const navigateHash = (hash: string) => {
    if (window.location.pathname !== "/") {
      navigateWithTransition(`/${hash}`);
      return;
    }
    if (hash === "#top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.querySelector(hash);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("ordikurniawan.devs@gmail.com");
      toast.success(
        lang === "en"
          ? "Email copied: ordikurniawan.devs@gmail.com"
          : "Email disalin: ordikurniawan.devs@gmail.com"
      );
    } catch {
      toast.error(
        lang === "en" ? "Failed to copy email" : "Gagal menyalin email"
      );
    }
  };

  return (
    <div
      className="fixed inset-0 z-[120] flex items-start justify-center pt-[14vh] px-4 bg-void/75 backdrop-blur-md"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-line-strong bg-surface/95 shadow-[0_24px_80px_rgba(0,0,0,0.85)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <Command label="Command Menu" className="w-full">
          <div className="flex items-center gap-3 px-4 border-b border-line">
            <Search className="w-4 h-4 text-titanium-400 shrink-0" />
            <Command.Input
              autoFocus
              placeholder={
                lang === "en"
                  ? "Type a command or search..."
                  : "Ketik perintah atau cari bagian..."
              }
              className="w-full py-3.5 bg-transparent text-sm text-titanium-50 placeholder:text-titanium-500 focus:outline-none font-sans"
            />
            <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono text-titanium-400 bg-surface-raised border border-line rounded">
              ESC
            </kbd>
          </div>

          <Command.List className="max-h-[320px] overflow-y-auto p-2 space-y-1">
            <Command.Empty className="py-8 text-center text-xs font-mono text-titanium-400">
              {lang === "en" ? "No results found." : "Tidak ada hasil."}
            </Command.Empty>

            <Command.Group
              heading={lang === "en" ? "Navigation" : "Navigasi"}
              className="[&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-titanium-500"
            >
              <CommandItem onSelect={() => runAction(() => navigateHash("#top"))}>
                <Home className="w-4 h-4 text-titanium-400" />
                <span>{lang === "en" ? "Back to Top" : "Kembali ke Atas"}</span>
              </CommandItem>
              <CommandItem
                onSelect={() => runAction(() => navigateHash("#projects"))}
              >
                <FolderKanban className="w-4 h-4 text-titanium-400" />
                <span>
                  {lang === "en" ? "Selected Work" : "Karya Pilihan"}
                </span>
              </CommandItem>
              <CommandItem
                onSelect={() => runAction(() => navigateHash("#about"))}
              >
                <User className="w-4 h-4 text-titanium-400" />
                <span>{lang === "en" ? "Profile & About" : "Profil"}</span>
              </CommandItem>
              <CommandItem
                onSelect={() => runAction(() => navigateHash("#contact"))}
              >
                <Mail className="w-4 h-4 text-titanium-400" />
                <span>
                  {lang === "en" ? "Contact & Collaboration" : "Kontak"}
                </span>
              </CommandItem>
              <CommandItem
                onSelect={() =>
                  runAction(() => navigateWithTransition("/champion-hall"))
                }
              >
                <Trophy className="w-4 h-4 text-amber-400" />
                <span>
                  {lang === "en" ? "Champ" : "Ruang Juara"}
                </span>
              </CommandItem>
            </Command.Group>

            <Command.Group
              heading={lang === "en" ? "Actions" : "Aksi Cepat"}
              className="[&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-titanium-500"
            >
              <CommandItem onSelect={() => runAction(copyEmail)}>
                <Copy className="w-4 h-4 text-holo" />
                <span>
                  {lang === "en"
                    ? "Copy Email (ordikurniawan.devs@gmail.com)"
                    : "Salin Email (ordikurniawan.devs@gmail.com)"}
                </span>
              </CommandItem>
              <CommandItem
                onSelect={() =>
                  runAction(() => {
                    togglePlay();
                    toast(
                      isPlaying
                        ? lang === "en"
                          ? "Music paused"
                          : "Musik dijeda"
                        : `${lang === "en" ? "Playing" : "Memutar"}: ${trackName}`
                    );
                  })
                }
              >
                {isPlaying ? (
                  <VolumeX className="w-4 h-4 text-titanium-400" />
                ) : (
                  <Volume2 className="w-4 h-4 text-holo" />
                )}
                <span>
                  {isPlaying
                    ? lang === "en"
                      ? "Pause Background Music"
                      : "Jeda Musik Latar"
                    : lang === "en"
                      ? "Play Background Music"
                      : "Putar Musik Latar"}
                </span>
              </CommandItem>
              <CommandItem
                onSelect={() =>
                  runAction(() => {
                    toggleLang();
                    toast.success(
                      lang === "en"
                        ? "Bahasa diubah ke Indonesia"
                        : "Language switched to English"
                    );
                  })
                }
              >
                <Languages className="w-4 h-4 text-titanium-400" />
                <span>
                  {lang === "en"
                    ? "Switch Language to Indonesian (ID)"
                    : "Ganti Bahasa ke Inggris (EN)"}
                </span>
              </CommandItem>
            </Command.Group>

            <Command.Group
              heading={lang === "en" ? "Links" : "Tautan"}
              className="[&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-titanium-500"
            >
              <CommandItem
                onSelect={() =>
                  runAction(() =>
                    window.open(
                      "https://github.com/znhacks",
                      "_blank",
                      "noopener,noreferrer"
                    )
                  )
                }
              >
                <ArrowUpRight className="w-4 h-4 text-titanium-400" />
                <span>GitHub (znhacks)</span>
              </CommandItem>
              <CommandItem
                onSelect={() =>
                  runAction(() =>
                    window.open(
                      "https://www.linkedin.com/in/ordi-kurniawan-2869193bb",
                      "_blank",
                      "noopener,noreferrer"
                    )
                  )
                }
              >
                <ArrowUpRight className="w-4 h-4 text-titanium-400" />
                <span>LinkedIn</span>
              </CommandItem>
              <CommandItem
                onSelect={() =>
                  runAction(() =>
                    window.open(
                      "https://sabitplay.vercel.app",
                      "_blank",
                      "noopener,noreferrer"
                    )
                  )
                }
              >
                <ArrowUpRight className="w-4 h-4 text-titanium-400" />
                <span>Sabitplay Studio</span>
              </CommandItem>
              <CommandItem
                onSelect={() =>
                  runAction(() =>
                    window.open(
                      "https://instagram.com/jxrzero",
                      "_blank",
                      "noopener,noreferrer"
                    )
                  )
                }
              >
                <ArrowUpRight className="w-4 h-4 text-titanium-400" />
                <span>Instagram (@jxrzero)</span>
              </CommandItem>
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}

function CommandItem({
  children,
  onSelect,
}: {
  children: React.ReactNode;
  onSelect: () => void;
}) {
  return (
    <Command.Item
      onSelect={onSelect}
      className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-mono text-titanium-200 cursor-pointer transition-colors aria-selected:bg-white/[0.08] aria-selected:text-white data-[selected=true]:bg-white/[0.08] data-[selected=true]:text-white"
    >
      {children}
    </Command.Item>
  );
}

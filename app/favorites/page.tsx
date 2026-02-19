import type { Metadata } from "next";
import { FavoritesClient } from "./FavoritesClient";

export const metadata: Metadata = {
  title: "Favorites",
  description: "Your saved AI prompts — quick access to your personal collection.",
};

export default function FavoritesPage() {
  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-white">
          Your <span className="text-gradient">Favorites</span>
        </h1>
        <p className="text-sm text-slate-400">
          Prompts you&apos;ve starred — saved in your browser.
        </p>
      </div>
      <FavoritesClient />
    </div>
  );
}

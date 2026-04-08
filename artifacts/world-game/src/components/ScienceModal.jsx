import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";
import { contentLibrary } from "../contentLibrary.js";

export function ScienceModal({ discoveryId, open, onOpenChange }) {
  const [isKhmer, setIsKhmer] = useState(false);

  const content = contentLibrary[discoveryId];

  if (!content) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="bg-slate-900 border border-slate-700 text-slate-100 max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-red-400 font-mono text-sm uppercase tracking-widest">
              Content Not Found
            </DialogTitle>
          </DialogHeader>
          <p className="text-slate-400 text-sm font-mono">
            No data found for ID: <span className="text-amber-400">{discoveryId}</span>
          </p>
          <DialogClose asChild>
            <button className="mt-4 w-full py-2 rounded border border-slate-600 text-slate-300 font-mono text-xs uppercase tracking-widest hover:bg-slate-800 transition-colors">
              Close
            </button>
          </DialogClose>
        </DialogContent>
      </Dialog>
    );
  }

  const scienceText = isKhmer ? content.science_km : content.science_en;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-slate-900 border border-cyan-900/60 text-slate-100 max-w-xl w-full mx-4 max-h-[90vh] overflow-y-auto rounded-lg shadow-2xl shadow-cyan-950/50">

        {/* Header */}
        <DialogHeader className="border-b border-slate-700 pb-3">
          <div className="flex items-start justify-between gap-2">
            <DialogTitle className="text-cyan-400 font-mono text-sm uppercase tracking-widest leading-tight">
              {content.title}
            </DialogTitle>
          </div>
          <p className="text-xs font-mono text-slate-500 uppercase tracking-widest mt-1">
            Design Science Discovery
          </p>
        </DialogHeader>

        {/* Language Toggle */}
        <div className="flex items-center gap-2 pt-1">
          <button
            onClick={() => setIsKhmer(false)}
            className={`px-3 py-1.5 rounded text-xs font-mono uppercase tracking-widest border transition-colors ${
              !isKhmer
                ? "bg-cyan-900/60 border-cyan-500 text-cyan-300"
                : "bg-transparent border-slate-700 text-slate-500 hover:border-slate-500 hover:text-slate-300"
            }`}
          >
            English
          </button>
          <button
            onClick={() => setIsKhmer(true)}
            className={`px-3 py-1.5 rounded text-xs font-mono border transition-colors ${
              isKhmer
                ? "bg-cyan-900/60 border-cyan-500 text-cyan-300"
                : "bg-transparent border-slate-700 text-slate-500 hover:border-slate-500 hover:text-slate-300"
            }`}
          >
            ភាសាខ្មែរ
          </button>
        </div>

        {/* Science Section */}
        <div className="bg-slate-800/60 border border-slate-700 rounded p-4">
          <h3 className="text-amber-400 font-mono text-xs uppercase tracking-widest mb-2">
            The Science
          </h3>
          <p
            className={`text-slate-200 leading-relaxed ${
              isKhmer ? "text-base" : "text-sm font-mono"
            }`}
          >
            {scienceText}
          </p>
        </div>

        {/* Impact Section */}
        {content.impact && (
          <div className="bg-cyan-950/40 border border-cyan-800/50 rounded p-3 flex items-start gap-2">
            <span className="text-cyan-400 font-mono text-xs uppercase tracking-widest shrink-0 mt-0.5">
              Impact
            </span>
            <p className="text-cyan-200 text-sm font-mono leading-relaxed">
              {content.impact}
            </p>
          </div>
        )}

        {/* Vocabulary Flashcards */}
        {content.vocabulary && content.vocabulary.length > 0 && (
          <div>
            <h3 className="text-amber-400 font-mono text-xs uppercase tracking-widest mb-2">
              Key Vocabulary
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {content.vocabulary.map((term, i) => (
                <div
                  key={i}
                  className="bg-slate-800 border border-slate-700 rounded p-3 text-center hover:border-amber-600/60 transition-colors"
                >
                  <p className="text-slate-100 font-mono text-sm font-semibold">
                    {term.en}
                  </p>
                  <p className="text-amber-300 text-sm mt-1">{term.km}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Close Button */}
        <DialogClose asChild>
          <button className="w-full py-2 rounded border border-slate-600 text-slate-400 font-mono text-xs uppercase tracking-widest hover:bg-slate-800 hover:text-slate-200 hover:border-slate-500 transition-colors mt-1">
            Close
          </button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}

export default ScienceModal;

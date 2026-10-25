import React, { useState } from 'react';
import {
  BookOpen, Search, ExternalLink, Bookmark, Check,
  Compass, GraduationCap, Cpu, Network, FileText, Globe, Library,
  Filter, Sparkles, AlertCircle
} from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { libraryResources } from '../data/libraryData';

export const DigitalLibrary = () => {
  const { bookmarks, toggleBookmark, isBookmarked } = useProgress();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showBookmarksOnly, setShowBookmarksOnly] = useState(false);
  const [externalModalUrl, setExternalModalUrl] = useState(null);

  const categories = [
    { key: 'all', label: 'All Resources' },
    { key: 'E-Books & Portals', label: 'E-Books & Portals' },
    { key: 'MOOCs & Video Courses', label: 'MOOCs & Courses' },
    { key: 'Engineering & Science', label: 'Engineering & Tech' },
    { key: 'Library Network & Journals', label: 'DELNET & Journals' },
    { key: 'Theses & Research', label: 'Theses (Shodhganga)' },
    { key: 'Open Educational Resources (OER)', label: 'Open Textbooks' },
  ];

  const filteredResources = libraryResources.filter((res) => {
    const matchesSearch =
      searchQuery.trim() === '' ||
      res.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.provider.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === 'all' || res.category === selectedCategory;

    const matchesBookmarks = !showBookmarksOnly || isBookmarked(res.id);

    return matchesSearch && matchesCategory && matchesBookmarks;
  });

  const handleOpenExternal = (url, title) => {
    setExternalModalUrl({ url, title });
  };

  const confirmExternalLeave = () => {
    if (externalModalUrl) {
      window.open(externalModalUrl.url, '_blank', 'noopener,noreferrer');
      setExternalModalUrl(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header Banner */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-brand-600 dark:text-brand-400">
          <BookOpen className="w-4 h-4" />
          <span>Academic Knowledge Vault</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900 dark:text-white">
          Digital Library & Research Resources Corner
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
          Unlock free access to lakhs of legitimate textbooks, IIT video lectures (NPTEL), UGC credit courses (SWAYAM), inter-library loan networks (DELNET), and open access research journals.
        </p>
      </div>

      {/* Recommended Top Platforms Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-900 to-indigo-900 text-white shadow-md space-y-2">
          <div className="flex items-center justify-between text-xs text-blue-200">
            <span>70+ Million Items</span>
            <span className="font-bold text-cyan-300">Govt. of India</span>
          </div>
          <h3 className="font-heading font-bold text-base">National Digital Library (NDLI)</h3>
          <p className="text-xs text-blue-200 line-clamp-2">Textbooks, simulation tools, and articles in 70+ languages.</p>
          <button
            onClick={() => handleOpenExternal("https://ndl.iitkgp.ac.in", "National Digital Library of India")}
            className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-300 hover:text-white pt-1"
          >
            Access Portal <ExternalLink className="w-3 h-3" />
          </button>
        </div>

        <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-900 to-purple-900 text-white shadow-md space-y-2">
          <div className="flex items-center justify-between text-xs text-indigo-200">
            <span>Credit Transfer</span>
            <span className="font-bold text-amber-300">UGC / MoE</span>
          </div>
          <h3 className="font-heading font-bold text-base">SWAYAM & NPTEL</h3>
          <p className="text-xs text-indigo-200 line-clamp-2">Free online courses taught by premier IIT and Central University faculty.</p>
          <button
            onClick={() => handleOpenExternal("https://swayam.gov.in", "SWAYAM Credit Courses")}
            className="inline-flex items-center gap-1 text-xs font-semibold text-amber-300 hover:text-white pt-1"
          >
            Access Portal <ExternalLink className="w-3 h-3" />
          </button>
        </div>

        <div className="p-4 rounded-2xl bg-gradient-to-br from-teal-900 to-slate-900 text-white shadow-md space-y-2">
          <div className="flex items-center justify-between text-xs text-teal-200">
            <span>7,500+ Libraries</span>
            <span className="font-bold text-teal-300">Inter-Library Loan</span>
          </div>
          <h3 className="font-heading font-bold text-base">DELNET Network</h3>
          <p className="text-xs text-teal-200 line-clamp-2">Borrow physical textbooks and rare thesis copies via your college librarian.</p>
          <button
            onClick={() => handleOpenExternal("https://delnet.in", "DELNET Union Catalog")}
            className="inline-flex items-center gap-1 text-xs font-semibold text-teal-300 hover:text-white pt-1"
          >
            Access Portal <ExternalLink className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="p-5 rounded-2xl glass-card border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search library resources by title, provider, or keyword..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:ring-2 focus:ring-brand-500"
            />
          </div>

          <button
            onClick={() => setShowBookmarksOnly(!showBookmarksOnly)}
            className={`px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all w-full sm:w-auto justify-center ${
              showBookmarksOnly
                ? 'bg-amber-500 text-white shadow-xs'
                : 'border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${showBookmarksOnly ? 'fill-white' : ''}`} />
            <span>My Bookmarks ({bookmarks.length})</span>
          </button>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
          {categories.map((c) => (
            <button
              key={c.key}
              onClick={() => setSelectedCategory(c.key)}
              className={`px-3 py-1.5 rounded-xl text-xs transition-all ${
                selectedCategory === c.key
                  ? 'bg-brand-600 text-white font-bold shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Resources Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResources.map((res) => {
          const bookmarked = isBookmarked(res.id);

          return (
            <div
              key={res.id}
              className="p-5 rounded-2xl glass-card-hover border border-slate-200 dark:border-slate-800 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="px-2.5 py-0.5 rounded-full font-semibold text-[10px] bg-brand-50 dark:bg-brand-950/60 text-brand-700 dark:text-brand-300">
                    {res.category}
                  </span>

                  <button
                    onClick={() => toggleBookmark(res.id)}
                    className="p-1 rounded-lg text-slate-400 hover:text-amber-500 transition-colors"
                    title={bookmarked ? "Remove bookmark" : "Save to bookmarks"}
                  >
                    <Bookmark className={`w-4 h-4 ${bookmarked ? 'fill-amber-500 text-amber-500' : ''}`} />
                  </button>
                </div>

                <div className="space-y-1">
                  <h3 className="font-heading font-bold text-base text-slate-800 dark:text-slate-100 line-clamp-2">
                    {res.title}
                  </h3>
                  <div className="text-[11px] font-medium text-brand-600 dark:text-brand-400">
                    {res.provider}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed pt-1">
                    {res.description}
                  </p>
                </div>

                {/* Features Bullets */}
                <div className="space-y-1 pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-400">
                  {res.features.slice(0, 2).map((feat, i) => (
                    <div key={i} className="flex items-center gap-1.5 truncate">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0"></span>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Footer with Verified External Notice */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  {res.level}
                </span>

                <button
                  onClick={() => handleOpenExternal(res.url, res.title)}
                  className="inline-flex items-center gap-1 font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-700"
                >
                  <span>Open Library</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredResources.length === 0 && (
        <div className="p-12 text-center rounded-3xl bg-slate-50 dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 space-y-3">
          <div className="text-3xl">📖</div>
          <h3 className="font-bold text-slate-800 dark:text-slate-200">No resources found</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            {showBookmarksOnly
              ? "You haven't bookmarked any library resources yet. Click the bookmark icon on any card to save it here."
              : "Try adjusting your search keywords or category filters."}
          </p>
        </div>
      )}

      {/* EXTERNAL LINK CONFIRMATION MODAL */}
      {externalModalUrl && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="max-w-md w-full p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4">
            <div className="w-10 h-10 rounded-2xl bg-brand-100 dark:bg-brand-900/50 flex items-center justify-center text-brand-600 dark:text-brand-400">
              <ExternalLink className="w-5 h-5" />
            </div>

            <div className="space-y-1">
              <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white">
                Leaving Digital Saathi
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                You are about to visit the official academic repository:
              </p>
              <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-mono text-slate-800 dark:text-slate-200 truncate mt-1">
                {externalModalUrl.url}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-[11px] text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Verified Authentic Educational Resource</span>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setExternalModalUrl(null)}
                className="btn-secondary text-xs py-2 px-4"
              >
                Cancel
              </button>
              <button
                onClick={confirmExternalLeave}
                className="btn-primary text-xs py-2 px-4"
              >
                Proceed to Resource →
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

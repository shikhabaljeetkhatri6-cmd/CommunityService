import React, { createContext, useContext, useState, useEffect } from 'react';
import { en } from '../translations/en';
import { hi } from '../translations/hi';
import { pa } from '../translations/pa';

const dictionaries = { en, hi, pa };

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [lang, setLangState] = useState(() => {
    return localStorage.getItem('ds_language') || 'en';
  });

  const setLanguage = (newLang) => {
    if (dictionaries[newLang]) {
      setLangState(newLang);
      localStorage.setItem('ds_language', newLang);
      document.documentElement.lang = newLang;
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Translation helper function
  const t = (path, fallback = '') => {
    const keys = path.split('.');
    let current = dictionaries[lang];
    for (const key of keys) {
      if (current && current[key] !== undefined) {
        current = current[key];
      } else {
        // Fallback to English if missing in hi or pa
        let engFallback = dictionaries.en;
        for (const k of keys) {
          if (engFallback && engFallback[k] !== undefined) {
            engFallback = engFallback[k];
          } else {
            return fallback || path;
          }
        }
        return engFallback;
      }
    }
    return current;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLanguage, t, languages: [
      { code: 'en', label: 'English', native: 'English', flag: '🇬🇧' },
      { code: 'hi', label: 'Hindi', native: 'हिंदी', flag: '🇮🇳' },
      { code: 'pa', label: 'Punjabi', native: 'ਪੰਜਾਬੀ', flag: '🇮🇳' },
    ] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);

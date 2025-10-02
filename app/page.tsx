'use client';

import { useState } from 'react';
import { Moon, Sun, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ProductScanner from '@/components/ProductScanner';
import HalalStatusCard from '@/components/HalalStatusCard';
import ProductInfoCard from '@/components/ProductInfoCard';
import IngredientsCard from '@/components/IngredientsCard';
import CountryInfoCard from '@/components/CountryInfoCard';
import CompanyInfoCard from '@/components/CompanyInfoCard';
import IsraelLinkCard from '@/components/IsraelLinkCard';
import AlternativesCard from '@/components/AlternativesCard';
import SafetyCard from '@/components/SafetyCard';
import APIStatusCard from '@/components/APIStatusCard';
import { Language, useTranslation } from '@/lib/translations';

export default function Home() {
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState<Language>('en');
  const [scanResults, setScanResults] = useState<any>(null);

  const t = useTranslation(language);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  const cycleLanguage = () => {
    const languages: Language[] = ['en', 'ur', 'ar'];
    const currentIndex = languages.indexOf(language);
    const nextIndex = (currentIndex + 1) % languages.length;
    setLanguage(languages[nextIndex]);
  };

  const handleScanComplete = (results: any) => {
    setScanResults(results);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'dark' : ''}`}>
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="container mx-auto px-4 py-8">
          <div className="flex justify-end gap-2 mb-6">
            <Button
              variant="outline"
              size="icon"
              onClick={cycleLanguage}
              className="backdrop-blur-sm bg-white/80 dark:bg-gray-800/80"
            >
              <Globe className="w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={toggleDarkMode}
              className="backdrop-blur-sm bg-white/80 dark:bg-gray-800/80"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>
          </div>

          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
              {t('title')}
            </h1>
            <p className="text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
              {t('subtitle')}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
              Powered by 20+ Global APIs • Real-time Data • AI Analysis
            </p>
          </div>

          <div className="mb-12">
            <ProductScanner language={language} t={t} onScanComplete={handleScanComplete} />
          </div>

          {scanResults && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {scanResults.halalCheck && (
                <div className="md:col-span-2 lg:col-span-3">
                  <HalalStatusCard halalCheck={scanResults.halalCheck} t={t} delay={0.1} />
                </div>
              )}

              {scanResults.product && (
                <>
                  <ProductInfoCard product={scanResults.product} t={t} delay={0.2} />
                  <IngredientsCard
                    halalCheck={scanResults.halalCheck}
                    product={scanResults.product}
                    t={t}
                    delay={0.3}
                  />
                </>
              )}

              {scanResults.israelLink && (
                <IsraelLinkCard israelLink={scanResults.israelLink} t={t} delay={0.4} />
              )}

              {scanResults.country && (
                <CountryInfoCard country={scanResults.country} t={t} delay={0.5} />
              )}

              {scanResults.company && (
                <CompanyInfoCard company={scanResults.company} t={t} delay={0.6} />
              )}

              {scanResults.alternatives && scanResults.alternatives.length > 0 && (
                <AlternativesCard alternatives={scanResults.alternatives} t={t} delay={0.7} />
              )}

              {scanResults.safety && (
                <SafetyCard safety={scanResults.safety} t={t} delay={0.8} />
              )}

              {scanResults.apis && (
                <APIStatusCard apis={scanResults.apis} t={t} delay={0.9} />
              )}
            </div>
          )}

          {!scanResults && (
            <div className="text-center py-12 text-gray-500 dark:text-gray-400">
              <p className="text-lg">
                Enter a barcode or product name to scan and get instant halal verification
              </p>
            </div>
          )}

          <footer className="mt-16 text-center text-sm text-gray-600 dark:text-gray-400 border-t border-gray-200 dark:border-gray-700 pt-8">
            <p className="mb-2">
              Halal Product Scanner • Global Coverage • 20+ API Integrations
            </p>
            <p>
              Data sources: OpenFoodFacts • FDA • USDA • Wikidata • Wikipedia • REST Countries • And more
            </p>
          </footer>
        </div>
      </div>
    </div>
  );
}

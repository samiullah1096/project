'use client';

import { useState } from 'react';
import { Search, Loader as Loader2, CircleAlert as AlertCircle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Language } from '@/lib/translations';
import { ProductAPIs, CountryAPIs, CompanyAPIs, BoycottAPIs, SafetyAPIs, AlternativeAPIs } from '@/lib/api-services';
import { HalalChecker } from '@/lib/halal-checker';

interface ProductScannerProps {
  language: Language;
  t: (key: string) => string;
  onScanComplete: (data: any) => void;
}

export default function ProductScanner({ language, t, onScanComplete }: ProductScannerProps) {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const scanProduct = async () => {
    if (!query.trim()) {
      setError('Please enter a barcode or product name');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const isBarcode = /^\d+$/.test(query.trim());

      const results = {
        query: query.trim(),
        timestamp: new Date().toISOString(),
        product: null as any,
        halalCheck: null as any,
        country: null as any,
        company: null as any,
        israelLink: null as any,
        alternatives: [] as any[],
        safety: null as any,
        apis: {
          openFoodFacts: null as any,
          foodRepo: null as any,
          openProductData: null as any,
          restCountries: null as any,
          geoNames: null as any,
          worldBank: null as any,
          wikidata: null as any,
          wikipedia: null as any,
          dbpedia: null as any,
          openSanctions: null as any,
          fdaEnforcement: null as any,
          usdaFoods: null as any,
          faostat: null as any,
        }
      };

      if (isBarcode) {
        const [offData, foodRepoData, opdData] = await Promise.all([
          ProductAPIs.fetchOpenFoodFacts(query),
          ProductAPIs.fetchFoodRepo(query),
          ProductAPIs.fetchOpenProductData(query)
        ]);

        results.apis.openFoodFacts = offData;
        results.apis.foodRepo = foodRepoData;
        results.apis.openProductData = opdData;

        results.product = offData || foodRepoData || opdData;
      } else {
        const searchResults = await ProductAPIs.searchOpenFoodFactsByName(query);
        results.apis.openFoodFacts = searchResults;

        if (searchResults && searchResults.length > 0) {
          results.product = searchResults[0];
        }
      }

      if (results.product) {
        results.halalCheck = HalalChecker.analyzeProduct(results.product);

        if (results.product.brands) {
          const [wikidata, wikipedia, sanctions] = await Promise.all([
            CompanyAPIs.checkIsraelLinkageWikidata(results.product.brands),
            CompanyAPIs.fetchWikipediaSummary(results.product.brands),
            BoycottAPIs.fetchOpenSanctions(results.product.brands)
          ]);

          results.apis.wikidata = wikidata;
          results.apis.wikipedia = wikipedia;
          results.apis.openSanctions = sanctions;

          results.company = wikipedia;
          results.israelLink = {
            wikidata: wikidata,
            sanctions: sanctions,
            detected: results.halalCheck.linkedToIsrael
          };
        }

        if (results.product.countries_tags && results.product.countries_tags.length > 0) {
          const countryName = results.product.countries_tags[0].replace('en:', '');
          const [restCountry, geoData, worldBankData] = await Promise.all([
            CountryAPIs.fetchRESTCountryByName(countryName),
            CountryAPIs.fetchGeoNames(countryName),
            CountryAPIs.fetchWorldBankData()
          ]);

          results.apis.restCountries = restCountry;
          results.apis.geoNames = geoData;
          results.apis.worldBank = worldBankData;

          results.country = restCountry;
        }

        if (results.product.categories_tags && results.product.categories_tags.length > 0) {
          const category = results.product.categories_tags[0].replace('en:', '');
          const alternatives = await ProductAPIs.fetchOpenFoodFactsCategory(category);
          results.alternatives = alternatives
            .filter((p: any) => p.product_name && p.product_name !== results.product?.product_name)
            .slice(0, 6);
        }

        const [fdaData, usdaData, faoData] = await Promise.all([
          SafetyAPIs.fetchFDAEnforcement(results.product.brands || results.product.product_name),
          AlternativeAPIs.fetchUSDAFoods(results.product.product_name || query),
          AlternativeAPIs.fetchFAOSTAT()
        ]);

        results.apis.fdaEnforcement = fdaData;
        results.apis.usdaFoods = usdaData;
        results.apis.faostat = faoData;
        results.safety = fdaData;
      }

      onScanComplete(results);
    } catch (err: any) {
      setError(err.message || 'An error occurred while scanning');
      console.error('Scan error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      scanProduct();
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="relative">
        <Input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder={t('searchPlaceholder')}
          className="h-14 pr-32 text-lg"
          disabled={loading}
        />
        <Button
          onClick={scanProduct}
          disabled={loading}
          className="absolute right-2 top-2 h-10"
        >
          {loading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <Search className="w-5 h-5 mr-2" />
          )}
          {loading ? t('loading') : t('scanButton')}
        </Button>
      </div>

      {error && (
        <div className="mt-4 p-4 bg-red-100 dark:bg-red-900/30 border border-red-500 rounded-lg flex items-start gap-2">
          <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
          <p className="text-red-600 dark:text-red-400">{error}</p>
        </div>
      )}
    </div>
  );
}

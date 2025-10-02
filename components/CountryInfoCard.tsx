'use client';

import ResultsCard from './ResultsCard';
import { Globe, Users, MapPin } from 'lucide-react';
import Image from 'next/image';

interface CountryInfoCardProps {
  country: any;
  t: (key: string) => string;
  delay?: number;
}

export default function CountryInfoCard({ country, t, delay }: CountryInfoCardProps) {
  if (!country) return null;

  return (
    <ResultsCard title={t('countryInfo')} icon={<Globe className="w-5 h-5" />} delay={delay}>
      <div className="space-y-4">
        <div className="flex items-center gap-4">
          {country.flags?.png && (
            <div className="relative w-16 h-12 rounded overflow-hidden border">
              <Image src={country.flags.png} alt="Flag" fill className="object-cover" />
            </div>
          )}
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
              {country.name?.common || country.name}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {country.region} {country.subregion && `• ${country.subregion}`}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {country.capital && (
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-gray-500 mt-1" />
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Capital</p>
                <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                  {Array.isArray(country.capital) ? country.capital[0] : country.capital}
                </p>
              </div>
            </div>
          )}

          {country.population && (
            <div className="flex items-start gap-2">
              <Users className="w-4 h-4 text-gray-500 mt-1" />
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Population</p>
                <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                  {(country.population / 1000000).toFixed(1)}M
                </p>
              </div>
            </div>
          )}
        </div>

        {country.languages && (
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Languages</p>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              {Object.values(country.languages).join(', ')}
            </p>
          </div>
        )}

        {country.currencies && (
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Currency</p>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              {Object.values(country.currencies)
                .map((c: any) => `${c.name} (${c.symbol})`)
                .join(', ')}
            </p>
          </div>
        )}
      </div>
    </ResultsCard>
  );
}

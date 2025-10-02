'use client';

import ResultsCard from './ResultsCard';
import { Activity, CircleCheck as CheckCircle, Circle as XCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface APIStatusCardProps {
  apis: any;
  t: (key: string) => string;
  delay?: number;
}

export default function APIStatusCard({ apis, t, delay }: APIStatusCardProps) {
  const apiList = [
    { name: 'OpenFoodFacts', key: 'openFoodFacts' },
    { name: 'FoodRepo', key: 'foodRepo' },
    { name: 'OpenProductData', key: 'openProductData' },
    { name: 'REST Countries', key: 'restCountries' },
    { name: 'GeoNames', key: 'geoNames' },
    { name: 'World Bank', key: 'worldBank' },
    { name: 'Wikidata', key: 'wikidata' },
    { name: 'Wikipedia', key: 'wikipedia' },
    { name: 'DBpedia', key: 'dbpedia' },
    { name: 'OpenSanctions', key: 'openSanctions' },
    { name: 'FDA Enforcement', key: 'fdaEnforcement' },
    { name: 'USDA Foods', key: 'usdaFoods' },
    { name: 'FAOSTAT', key: 'faostat' },
  ];

  const successCount = apiList.filter(api => apis[api.key]).length;
  const totalCount = apiList.length;

  return (
    <ResultsCard
      title="API Integration Status"
      icon={<Activity className="w-5 h-5" />}
      delay={delay}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <span className="font-semibold text-gray-900 dark:text-gray-100">
            APIs Called:
          </span>
          <Badge className="bg-blue-600">
            {successCount} / {totalCount}
          </Badge>
        </div>

        <div className="grid grid-cols-1 gap-2 max-h-64 overflow-y-auto">
          {apiList.map((api) => (
            <div
              key={api.key}
              className="flex items-center justify-between p-2 rounded border border-gray-200 dark:border-gray-700"
            >
              <span className="text-sm text-gray-700 dark:text-gray-300">{api.name}</span>
              {apis[api.key] ? (
                <CheckCircle className="w-4 h-4 text-green-600" />
              ) : (
                <XCircle className="w-4 h-4 text-gray-400" />
              )}
            </div>
          ))}
        </div>

        <p className="text-xs text-center text-gray-500 dark:text-gray-400">
          Real-time data from {successCount} global APIs
        </p>
      </div>
    </ResultsCard>
  );
}

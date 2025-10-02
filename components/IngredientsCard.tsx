'use client';

import ResultsCard from './ResultsCard';
import { FlaskConical, CircleAlert as AlertCircle, CircleCheck as CheckCircle, CircleHelp as HelpCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface IngredientsCardProps {
  halalCheck: any;
  product: any;
  t: (key: string) => string;
  delay?: number;
}

export default function IngredientsCard({ halalCheck, product, t, delay }: IngredientsCardProps) {
  return (
    <ResultsCard
      title={t('ingredients')}
      icon={<FlaskConical className="w-5 h-5" />}
      delay={delay}
    >
      <div className="space-y-4">
        {halalCheck.ingredientAnalysis.haram.length > 0 && (
          <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
            <div className="flex items-center gap-2 mb-2">
              <AlertCircle className="w-5 h-5 text-red-600" />
              <h4 className="font-semibold text-red-700 dark:text-red-400">
                Haram Ingredients
              </h4>
            </div>
            <div className="flex flex-wrap gap-2">
              {halalCheck.ingredientAnalysis.haram.map((ing: string, idx: number) => (
                <Badge key={idx} variant="destructive">
                  {ing}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {halalCheck.ingredientAnalysis.doubtful.length > 0 && (
          <div className="p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg border border-orange-200 dark:border-orange-800">
            <div className="flex items-center gap-2 mb-2">
              <HelpCircle className="w-5 h-5 text-orange-600" />
              <h4 className="font-semibold text-orange-700 dark:text-orange-400">
                Doubtful Ingredients
              </h4>
            </div>
            <div className="flex flex-wrap gap-2">
              {halalCheck.ingredientAnalysis.doubtful.map((ing: string, idx: number) => (
                <Badge key={idx} className="bg-orange-500">
                  {ing}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {halalCheck.ingredientAnalysis.safe.length > 0 && (
          <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <h4 className="font-semibold text-green-700 dark:text-green-400">
                Safe Ingredients
              </h4>
            </div>
            <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto">
              {halalCheck.ingredientAnalysis.safe.slice(0, 20).map((ing: string, idx: number) => (
                <Badge key={idx} variant="outline" className="text-green-700 dark:text-green-400">
                  {ing}
                </Badge>
              ))}
              {halalCheck.ingredientAnalysis.safe.length > 20 && (
                <Badge variant="outline">
                  +{halalCheck.ingredientAnalysis.safe.length - 20} more
                </Badge>
              )}
            </div>
          </div>
        )}

        {product.ingredients_text && (
          <div className="mt-4">
            <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Full Ingredients List:
            </h4>
            <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
              {product.ingredients_text}
            </p>
          </div>
        )}
      </div>
    </ResultsCard>
  );
}

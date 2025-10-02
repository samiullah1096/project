'use client';

import ResultsCard from './ResultsCard';
import { Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';

interface AlternativesCardProps {
  alternatives: any[];
  t: (key: string) => string;
  delay?: number;
}

export default function AlternativesCard({ alternatives, t, delay }: AlternativesCardProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!alternatives || alternatives.length === 0) return null;

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % alternatives.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + alternatives.length) % alternatives.length);
  };

  const current = alternatives[currentIndex];

  return (
    <ResultsCard
      title={t('alternatives')}
      icon={<Sparkles className="w-5 h-5" />}
      delay={delay}
      className="border-blue-500"
    >
      <div className="space-y-4">
        <div className="relative">
          {current.image_url && (
            <div className="relative w-full h-40 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800 mb-3">
              <Image
                src={current.image_url}
                alt={current.product_name || 'Alternative'}
                fill
                className="object-contain"
              />
            </div>
          )}

          <div>
            <h4 className="font-bold text-gray-900 dark:text-gray-100">
              {current.product_name || 'Unknown Product'}
            </h4>
            {current.brands && (
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                {current.brands}
              </p>
            )}
          </div>

          {current.labels && current.labels.toLowerCase().includes('halal') && (
            <Badge className="mt-2 bg-green-600 text-white">
              {t('certified')}
            </Badge>
          )}

          {current.nutrition_grades && (
            <div className="mt-2">
              <Badge variant="outline">
                Nutrition: {current.nutrition_grades.toUpperCase()}
              </Badge>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between pt-4 border-t">
          <Button
            variant="outline"
            size="sm"
            onClick={prev}
            disabled={alternatives.length <= 1}
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>

          <span className="text-sm text-gray-600 dark:text-gray-400">
            {currentIndex + 1} / {alternatives.length}
          </span>

          <Button
            variant="outline"
            size="sm"
            onClick={next}
            disabled={alternatives.length <= 1}
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>

        <p className="text-xs text-center text-gray-500 dark:text-gray-400">
          Swipe to see more halal alternatives
        </p>
      </div>
    </ResultsCard>
  );
}

'use client';

import ResultsCard from './ResultsCard';
import { Package, Tag, MapPin, Star } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';

interface ProductInfoCardProps {
  product: any;
  t: (key: string) => string;
  delay?: number;
}

export default function ProductInfoCard({ product, t, delay }: ProductInfoCardProps) {
  return (
    <ResultsCard title={t('productInfo')} icon={<Package className="w-5 h-5" />} delay={delay}>
      <div className="space-y-4">
        {product.image_url && (
          <div className="relative w-full h-48 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800">
            <Image
              src={product.image_url}
              alt={product.product_name || 'Product'}
              fill
              className="object-contain"
            />
          </div>
        )}

        <div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
            {product.product_name || product.name || 'Unknown Product'}
          </h3>
          {product.brands && (
            <div className="flex items-center gap-2 mt-2">
              <Tag className="w-4 h-4 text-gray-500" />
              <p className="text-gray-600 dark:text-gray-400">{product.brands}</p>
            </div>
          )}
        </div>

        {product.categories && (
          <div>
            <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              {t('category')}:
            </p>
            <div className="flex flex-wrap gap-2">
              {product.categories.split(',').slice(0, 3).map((cat: string, idx: number) => (
                <Badge key={idx} variant="secondary">
                  {cat.trim()}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {product.countries && (
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-gray-500" />
            <p className="text-sm text-gray-600 dark:text-gray-400">
              <span className="font-semibold">{t('origin')}:</span> {product.countries}
            </p>
          </div>
        )}

        {product.nutrition_grades && (
          <div className="flex items-center gap-2">
            <Star className="w-4 h-4 text-gray-500" />
            <p className="text-sm text-gray-600 dark:text-gray-400">
              <span className="font-semibold">{t('nutrition')}:</span>{' '}
              <Badge variant={product.nutrition_grades === 'a' ? 'default' : 'secondary'}>
                {product.nutrition_grades.toUpperCase()}
              </Badge>
            </p>
          </div>
        )}
      </div>
    </ResultsCard>
  );
}

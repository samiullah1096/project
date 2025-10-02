'use client';

import ResultsCard from './ResultsCard';
import { ShieldAlert, CircleCheck as CheckCircle, CircleAlert as AlertCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface SafetyCardProps {
  safety: any;
  t: (key: string) => string;
  delay?: number;
}

export default function SafetyCard({ safety, t, delay }: SafetyCardProps) {
  const hasRecalls = safety && safety.results && safety.results.length > 0;

  return (
    <ResultsCard
      title={t('safetyRecalls')}
      icon={<ShieldAlert className="w-5 h-5" />}
      delay={delay}
      className={hasRecalls ? 'border-red-500' : 'border-green-500'}
    >
      {hasRecalls ? (
        <div className="space-y-3">
          <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
            <div className="flex items-center gap-2 mb-2">
              <AlertCircle className="w-5 h-5 text-red-600" />
              <h4 className="font-semibold text-red-700 dark:text-red-400">
                {t('warning')}: {safety.results.length} Recall(s) Found
              </h4>
            </div>
          </div>

          {safety.results.slice(0, 3).map((recall: any, idx: number) => (
            <div
              key={idx}
              className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <h5 className="font-semibold text-sm text-gray-900 dark:text-gray-100">
                  {recall.reason_for_recall || 'Safety Recall'}
                </h5>
                <Badge variant="destructive" className="text-xs">
                  {recall.status || 'Active'}
                </Badge>
              </div>

              {recall.product_description && (
                <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
                  {recall.product_description.slice(0, 150)}
                  {recall.product_description.length > 150 ? '...' : ''}
                </p>
              )}

              {recall.recall_initiation_date && (
                <p className="text-xs text-gray-500 dark:text-gray-500">
                  Date: {recall.recall_initiation_date}
                </p>
              )}
            </div>
          ))}

          {safety.results.length > 3 && (
            <p className="text-xs text-center text-gray-500 dark:text-gray-400">
              +{safety.results.length - 3} more recalls
            </p>
          )}
        </div>
      ) : (
        <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
          <div className="flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-green-600" />
            <div>
              <h3 className="text-lg font-bold text-green-800 dark:text-green-200">
                {t('safe')}
              </h3>
              <p className="text-sm text-green-700 dark:text-green-300">
                No safety recalls found for this product
              </p>
            </div>
          </div>
        </div>
      )}
    </ResultsCard>
  );
}

'use client';

import ResultsCard from './ResultsCard';
import { Shield, TriangleAlert as AlertTriangle, CircleCheck as CheckCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface IsraelLinkCardProps {
  israelLink: any;
  t: (key: string) => string;
  delay?: number;
}

export default function IsraelLinkCard({ israelLink, t, delay }: IsraelLinkCardProps) {
  const hasLink = israelLink?.detected || false;

  return (
    <ResultsCard
      title={t('israelLink')}
      icon={<Shield className="w-5 h-5" />}
      delay={delay}
      className={hasLink ? 'border-yellow-500' : 'border-green-500'}
    >
      <div className={`p-4 rounded-lg ${hasLink ? 'bg-yellow-50 dark:bg-yellow-900/20' : 'bg-green-50 dark:bg-green-900/20'}`}>
        <div className="flex items-center gap-3 mb-4">
          {hasLink ? (
            <>
              <AlertTriangle className="w-8 h-8 text-yellow-600" />
              <div>
                <h3 className="text-lg font-bold text-yellow-800 dark:text-yellow-200">
                  {t('linkedToIsrael')}
                </h3>
                <p className="text-sm text-yellow-700 dark:text-yellow-300">
                  {t('considerBoycott')}
                </p>
              </div>
            </>
          ) : (
            <>
              <CheckCircle className="w-8 h-8 text-green-600" />
              <div>
                <h3 className="text-lg font-bold text-green-800 dark:text-green-200">
                  {t('notLinked')}
                </h3>
                <p className="text-sm text-green-700 dark:text-green-300">
                  No direct Israel connection detected
                </p>
              </div>
            </>
          )}
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">Wikidata Check:</span>
            <Badge variant={israelLink?.wikidata ? 'default' : 'secondary'}>
              {israelLink?.wikidata ? 'Data Found' : 'No Data'}
            </Badge>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">Sanctions Check:</span>
            <Badge variant={israelLink?.sanctions ? 'default' : 'secondary'}>
              {israelLink?.sanctions ? 'Listed' : 'Clear'}
            </Badge>
          </div>
        </div>

        {hasLink && (
          <div className="mt-4 p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded border-l-4 border-yellow-600">
            <p className="text-xs text-yellow-800 dark:text-yellow-200">
              This product or brand may have connections to Israel based on available data.
              Consider supporting alternative halal brands from Muslim-owned businesses.
            </p>
          </div>
        )}
      </div>
    </ResultsCard>
  );
}

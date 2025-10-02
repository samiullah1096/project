'use client';

import ResultsCard from './ResultsCard';
import { Badge } from '@/components/ui/badge';
import { CircleCheck as CheckCircle, Circle as XCircle, TriangleAlert as AlertTriangle, Info } from 'lucide-react';
import { HalalChecker, HalalStatus } from '@/lib/halal-checker';

interface HalalStatusCardProps {
  halalCheck: any;
  t: (key: string) => string;
  delay?: number;
}

export default function HalalStatusCard({ halalCheck, t, delay }: HalalStatusCardProps) {
  const getStatusIcon = (status: HalalStatus) => {
    switch (status) {
      case 'halal':
        return <CheckCircle className="w-8 h-8" />;
      case 'haram':
        return <XCircle className="w-8 h-8" />;
      case 'doubtful':
        return <AlertTriangle className="w-8 h-8" />;
      default:
        return <Info className="w-8 h-8" />;
    }
  };

  const getStatusText = (status: HalalStatus) => {
    switch (status) {
      case 'halal':
        return t('halal');
      case 'haram':
        return t('haram');
      case 'doubtful':
        return t('doubtful');
      case 'mustahab':
        return t('mustahab');
      case 'makruh':
        return t('makruh');
      default:
        return status;
    }
  };

  const borderColor = HalalChecker.getStatusBorderColor(halalCheck.status);
  const bgColor = HalalChecker.getStatusBgColor(halalCheck.status);
  const textColor = HalalChecker.getStatusColor(halalCheck.status);

  return (
    <ResultsCard
      title={t('halalStatus')}
      icon={getStatusIcon(halalCheck.status)}
      delay={delay}
      className={borderColor}
    >
      <div className={`p-6 rounded-lg ${bgColor}`}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className={`text-3xl font-bold ${textColor}`}>
              {getStatusText(halalCheck.status)}
            </h3>
            {halalCheck.halalCertified && (
              <Badge className="mt-2 bg-green-600 text-white">
                {t('certified')}
              </Badge>
            )}
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600 dark:text-gray-400">{t('confidence')}</p>
            <p className={`text-2xl font-bold ${textColor}`}>{halalCheck.confidence}%</p>
          </div>
        </div>

        {halalCheck.linkedToIsrael && (
          <div className="mb-4 p-3 bg-yellow-100 dark:bg-yellow-900/30 border-l-4 border-yellow-600 rounded">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-yellow-600" />
              <p className="font-semibold text-yellow-800 dark:text-yellow-200">
                {t('linkedToIsrael')} - {t('considerBoycott')}
              </p>
            </div>
          </div>
        )}

        <div className="space-y-2">
          <h4 className="font-semibold text-sm text-gray-700 dark:text-gray-300">
            {t('reasons')}:
          </h4>
          <ul className="space-y-1">
            {halalCheck.reasons.map((reason: string, idx: number) => (
              <li key={idx} className="text-sm text-gray-600 dark:text-gray-400 flex items-start gap-2">
                <span className="text-gray-400 mt-1">•</span>
                <span>{reason}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </ResultsCard>
  );
}

'use client';

import ResultsCard from './ResultsCard';
import { Building2, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CompanyInfoCardProps {
  company: any;
  t: (key: string) => string;
  delay?: number;
}

export default function CompanyInfoCard({ company, t, delay }: CompanyInfoCardProps) {
  if (!company) return null;

  return (
    <ResultsCard title={t('companyInfo')} icon={<Building2 className="w-5 h-5" />} delay={delay}>
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
            {company.title || company.displaytitle}
          </h3>
        </div>

        {company.extract && (
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
            {company.extract}
          </p>
        )}

        {company.thumbnail && (
          <div className="relative w-full h-32 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800">
            <img
              src={company.thumbnail.source}
              alt={company.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {company.content_urls?.desktop?.page && (
          <Button
            variant="outline"
            size="sm"
            className="w-full"
            onClick={() => window.open(company.content_urls.desktop.page, '_blank')}
          >
            <ExternalLink className="w-4 h-4 mr-2" />
            {t('viewDetails')}
          </Button>
        )}
      </div>
    </ResultsCard>
  );
}

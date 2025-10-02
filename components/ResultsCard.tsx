'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface ResultsCardProps {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
  delay?: number;
  className?: string;
}

export default function ResultsCard({ title, icon, children, delay = 0, className = '' }: ResultsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
    >
      <Card className={`overflow-hidden backdrop-blur-sm bg-white/80 dark:bg-gray-900/80 border-2 ${className}`}>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            {icon}
            {title}
          </CardTitle>
        </CardHeader>
        <CardContent>{children}</CardContent>
      </Card>
    </motion.div>
  );
}

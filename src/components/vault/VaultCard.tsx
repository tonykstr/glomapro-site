'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { fadeInUp } from '@/lib/motion';

interface VaultCardProps {
  title: string;
  metric: string;
  tags: string[];
  onClick: () => void;
}

export function VaultCard({ title, metric, tags, onClick }: VaultCardProps) {
  return (
    <motion.div variants={fadeInUp} layout>
      <Card
        title={title}
        metric={metric}
        tags={tags}
        placeholderType="video"
        placeholderLabel="(Aici video case study — 6-12s clip)"
        onClick={onClick}
      />
    </motion.div>
  );
}

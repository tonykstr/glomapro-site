'use client';

import { useTranslations } from 'next-intl';
import { Modal } from '@/components/ui/Modal';
import { Placeholder } from '@/components/ui/Placeholder';
import type { CaseStudy } from '@/types';

interface VaultModalProps {
  study: CaseStudy | null;
  open: boolean;
  onClose: () => void;
}

export function VaultModal({ study, open, onClose }: VaultModalProps) {
  const t = useTranslations('Vault');

  if (!study) return null;

  return (
    <Modal open={open} onClose={onClose} title={study.title}>
      <div className="space-y-8">
        {/* Metric hero */}
        <div className="flex items-center gap-4">
          <div className="px-4 py-2 rounded-full bg-gradient-to-r from-royal-blue to-cyan-fresh text-white font-bold text-lg">
            {study.metric}
          </div>
          <div className="flex gap-2">
            {study.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-full text-xs bg-white/[0.04] text-white/40 border border-white/[0.04]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Before / After split screen */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <span className="text-label text-white/30 block mb-2">{t('modalBefore')}</span>
            <Placeholder type="chart" label="(Aici screen recording BEFORE)" aspectRatio="4/3" />
          </div>
          <div>
            <span className="text-label text-white/30 block mb-2">{t('modalAfter')}</span>
            <Placeholder type="chart" label="(Aici screen recording AFTER)" aspectRatio="4/3" />
          </div>
        </div>

        {/* Challenge */}
        <div>
          <h3 className="text-h3 text-white/80 mb-3">{t('modalChallenge')}</h3>
          <p className="text-body text-white/50">{study.challenge}</p>
        </div>

        {/* Approach */}
        <div>
          <h3 className="text-h3 text-white/80 mb-3">{t('modalApproach')}</h3>
          <p className="text-body text-white/50">{study.approach}</p>
        </div>

        {/* Creative showcase */}
        <div className="grid grid-cols-3 gap-3">
          <Placeholder type="video" label="(Aici winning creative)" aspectRatio="9/16" />
          <Placeholder type="image" label="(Aici ad testing board)" aspectRatio="9/16" />
          <Placeholder type="chart" label="(Aici funnel flow)" aspectRatio="9/16" />
        </div>

        {/* Results */}
        <div>
          <h3 className="text-h3 text-white/80 mb-3">{t('modalResults')}</h3>
          <p className="text-body text-white/50">{study.results}</p>
        </div>

        {/* Testimonial */}
        <div className="p-6 rounded-[var(--radius-bento)] bg-charcoal-deep border border-peach-warmth/10">
          <h3 className="text-h3 text-peach-warmth/60 mb-3">{t('modalTestimonial')}</h3>
          <Placeholder type="clip" label="(Aici testimonial video client)" aspectRatio="16/9" />
          <p className="text-body text-white/50 mt-4 italic">&ldquo;{study.testimonial}&rdquo;</p>
        </div>
      </div>
    </Modal>
  );
}

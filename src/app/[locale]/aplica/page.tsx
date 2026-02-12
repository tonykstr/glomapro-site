'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Section } from '@/components/ui/Section';
import { BentoTile } from '@/components/ui/BentoTile';
import { Button } from '@/components/ui/Button';
import { fadeInUp, staggerContainer, snapTransition } from '@/lib/motion';
import { useMotionSafe } from '@/hooks/useReducedMotion';
import { CheckCircle, ArrowLeft, ArrowRight } from 'lucide-react';

const TOTAL_STEPS = 4;

export default function ApplyPage() {
  const t = useTranslations('Apply');
  const { getVariants, getContainerVariants } = useMotionSafe();
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    businessName: '',
    businessUrl: '',
    businessIndustry: '',
    businessRevenue: '',
    currentChannels: '',
    currentAgency: '',
    currentChallenge: '',
    goalMetric: '',
    goalTimeline: '',
    goalBudget: '',
    contactName: '',
    contactEmail: '',
    contactPhone: '',
    contactPreferred: '',
  });

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    // Placeholder — in production, POST to /api/apply
    setSubmitted(true);
  };

  const stepTitles = [t('step1Title'), t('step2Title'), t('step3Title'), t('step4Title')];

  const inputClass =
    'w-full bg-charcoal-deep border border-white/[0.08] rounded-[var(--radius-bento-sm)] px-4 py-3 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-cyan-fresh/30 transition-colors';
  const textareaClass =
    'w-full bg-charcoal-deep border border-white/[0.08] rounded-[var(--radius-bento-sm)] px-4 py-3 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-cyan-fresh/30 transition-colors min-h-[100px] resize-none';
  const labelClass = 'block text-caption text-white/40 mb-2';

  if (submitted) {
    return (
      <Section>
        <motion.div
          initial="hidden"
          animate="visible"
          variants={getContainerVariants(staggerContainer)}
          className="max-w-[500px] mx-auto text-center space-y-6"
        >
          <motion.div variants={getVariants(fadeInUp)}>
            <div className="w-16 h-16 rounded-full bg-cyan-fresh/10 flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={32} className="text-cyan-fresh" />
            </div>
            <h1 className="text-h2 text-white/90">{t('successTitle')}</h1>
            <p className="text-body text-white/50 mt-2">{t('successText')}</p>
          </motion.div>
        </motion.div>
      </Section>
    );
  }

  return (
    <Section withGlow>
      <motion.div
        initial="hidden"
        animate="visible"
        variants={getContainerVariants(staggerContainer)}
        className="max-w-[640px] mx-auto space-y-8"
      >
        {/* Header */}
        <motion.div variants={getVariants(fadeInUp)}>
          <h1 className="text-h1 text-white/90 mb-3">{t('pageTitle')}</h1>
          <p className="text-body text-white/50">{t('pageSubtitle')}</p>
        </motion.div>

        {/* Progress bar */}
        <motion.div variants={getVariants(fadeInUp)} className="space-y-3">
          <div className="flex justify-between">
            {stepTitles.map((title, i) => (
              <span
                key={i}
                className={`text-caption transition-colors ${
                  i <= step ? 'text-cyan-fresh/60' : 'text-white/20'
                }`}
              >
                {title}
              </span>
            ))}
          </div>
          <div className="h-1 bg-white/[0.06] rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-royal-blue to-cyan-fresh rounded-full"
              animate={{ width: `${((step + 1) / TOTAL_STEPS) * 100}%` }}
              transition={snapTransition}
            />
          </div>
        </motion.div>

        {/* Form steps */}
        <motion.div variants={getVariants(fadeInUp)}>
          <BentoTile>
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={snapTransition}
                className="space-y-5"
              >
                {step === 0 && (
                  <>
                    <div>
                      <label className={labelClass}>{t('businessName')}</label>
                      <input type="text" className={inputClass} value={formData.businessName} onChange={(e) => updateField('businessName', e.target.value)} />
                    </div>
                    <div>
                      <label className={labelClass}>{t('businessUrl')}</label>
                      <input type="url" className={inputClass} value={formData.businessUrl} onChange={(e) => updateField('businessUrl', e.target.value)} />
                    </div>
                    <div>
                      <label className={labelClass}>{t('businessIndustry')}</label>
                      <input type="text" className={inputClass} value={formData.businessIndustry} onChange={(e) => updateField('businessIndustry', e.target.value)} />
                    </div>
                    <div>
                      <label className={labelClass}>{t('businessRevenue')}</label>
                      <input type="text" className={inputClass} value={formData.businessRevenue} onChange={(e) => updateField('businessRevenue', e.target.value)} />
                    </div>
                  </>
                )}

                {step === 1 && (
                  <>
                    <div>
                      <label className={labelClass}>{t('currentChannels')}</label>
                      <input type="text" className={inputClass} value={formData.currentChannels} onChange={(e) => updateField('currentChannels', e.target.value)} />
                    </div>
                    <div>
                      <label className={labelClass}>{t('currentAgency')}</label>
                      <textarea className={textareaClass} value={formData.currentAgency} onChange={(e) => updateField('currentAgency', e.target.value)} />
                    </div>
                    <div>
                      <label className={labelClass}>{t('currentChallenge')}</label>
                      <textarea className={textareaClass} value={formData.currentChallenge} onChange={(e) => updateField('currentChallenge', e.target.value)} />
                    </div>
                  </>
                )}

                {step === 2 && (
                  <>
                    <div>
                      <label className={labelClass}>{t('goalMetric')}</label>
                      <input type="text" className={inputClass} value={formData.goalMetric} onChange={(e) => updateField('goalMetric', e.target.value)} />
                    </div>
                    <div>
                      <label className={labelClass}>{t('goalTimeline')}</label>
                      <input type="text" className={inputClass} value={formData.goalTimeline} onChange={(e) => updateField('goalTimeline', e.target.value)} />
                    </div>
                    <div>
                      <label className={labelClass}>{t('goalBudget')}</label>
                      <input type="text" className={inputClass} value={formData.goalBudget} onChange={(e) => updateField('goalBudget', e.target.value)} />
                    </div>
                  </>
                )}

                {step === 3 && (
                  <>
                    <div>
                      <label className={labelClass}>{t('contactName')}</label>
                      <input type="text" className={inputClass} value={formData.contactName} onChange={(e) => updateField('contactName', e.target.value)} />
                    </div>
                    <div>
                      <label className={labelClass}>{t('contactEmail')}</label>
                      <input type="email" className={inputClass} value={formData.contactEmail} onChange={(e) => updateField('contactEmail', e.target.value)} />
                    </div>
                    <div>
                      <label className={labelClass}>{t('contactPhone')}</label>
                      <input type="tel" className={inputClass} value={formData.contactPhone} onChange={(e) => updateField('contactPhone', e.target.value)} />
                    </div>
                    <div>
                      <label className={labelClass}>{t('contactPreferred')}</label>
                      <input type="text" className={inputClass} value={formData.contactPreferred} onChange={(e) => updateField('contactPreferred', e.target.value)} />
                    </div>
                  </>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/[0.04]">
              {step > 0 ? (
                <Button variant="ghost" size="md" onClick={() => setStep((s) => s - 1)}>
                  <ArrowLeft size={16} />
                  {t('back')}
                </Button>
              ) : (
                <div />
              )}

              {step < TOTAL_STEPS - 1 ? (
                <Button variant="primary" size="md" onClick={() => setStep((s) => s + 1)}>
                  {t('next')}
                  <ArrowRight size={16} />
                </Button>
              ) : (
                <Button variant="cta" size="md" onClick={handleSubmit}>
                  {t('submit')}
                </Button>
              )}
            </div>
          </BentoTile>
        </motion.div>
      </motion.div>
    </Section>
  );
}

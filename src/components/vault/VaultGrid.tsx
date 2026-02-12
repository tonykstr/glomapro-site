'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { VaultCard } from './VaultCard';
import { VaultModal } from './VaultModal';
import { useVaultFilters } from '@/stores/vaultFilters';
import { staggerContainer } from '@/lib/motion';
import type { CaseStudy } from '@/types';

// Placeholder case studies data
const caseStudies: CaseStudy[] = [
  {
    id: '1',
    title: 'eCommerce Fashion — Scalare 3x în 90 zile',
    metric: 'ROAS 5.1x',
    tags: ['Meta Ads', 'Video', 'eCommerce'],
    business: 'ecom',
    channel: 'meta',
    assetType: 'studio',
    outcome: 'roas',
    challenge: 'Brandul avea un ROAS de 1.8x și nu reușea să scaleze peste €5,000/lună în ads fără pierderi. Creative-urile erau statice, landing page-ul era pagina de categorie.',
    approach: 'Am construit un funnel dedicat cu landing page optimizat, am produs 15 variante video în prima lună, am structurat contul Meta cu campaign budget optimization și am implementat server-side tracking.',
    results: 'În 90 de zile: ROAS de la 1.8x la 5.1x, buget scalat de la €5k la €15k/lună, revenue crescut 3x. Funnel-ul a devenit principalul canal de achiziție.',
    testimonial: 'Am încercat 3 agenții înainte. GlomaPro e prima care a mutat efectiv numerele, nu doar slide-urile din raport.',
  },
  {
    id: '2',
    title: 'SaaS B2B — CPL redus cu 62%',
    metric: 'CPL -62%',
    tags: ['Google Ads', 'Funnel', 'SaaS'],
    business: 'saas',
    channel: 'google',
    assetType: 'static',
    outcome: 'cpl',
    challenge: 'CPL-ul pe Google Ads era de €85 per lead calificat, cu un conversion rate pe landing page de 2.1%. Tracking-ul nu diferenția între MQL și SQL.',
    approach: 'Am reconstruit landing page-ul cu message match pe fiecare ad group, am implementat tracking granular cu lead scoring, am optimizat bidding-ul pe Google pentru conversii calificate, nu orice form fill.',
    results: 'CPL redus de la €85 la €32 (−62%). Conversion rate pe landing page crescut la 5.8%. Pipeline-ul de SQL-uri s-a triplat.',
    testimonial: 'Nu știam că avem o problemă de funnel până nu ne-au arătat datele. Acum vedem exact unde pierdem și unde câștigăm.',
  },
  {
    id: '3',
    title: 'High-Ticket Services — Pipeline 2x',
    metric: 'Pipeline +104%',
    tags: ['Full Stack', 'Video', 'High-Ticket'],
    business: 'service',
    channel: 'mixed',
    assetType: 'founder',
    outcome: 'revenue',
    challenge: 'Business de consultanță cu ticket mediu de €10k. Pipeline stagnant la 8-10 lead-uri/lună. Depindeau de referral-uri și nu aveau un canal de achiziție predictibil.',
    approach: 'Am produs conținut video cu fondatorul (authority positioning), am construit un funnel de aplicație, am lansat Meta Ads targetate pe custom audiences, și am implementat un email nurture sequence pentru lead-urile necalificate.',
    results: 'Pipeline de la 9 la 18.4 lead-uri calificate/lună (+104%). 3 contracte noi în prima lună. Cost per lead calificat: €45.',
    testimonial: 'Pentru prima dată avem un sistem predictibil de achiziție. Nu mai așteptăm telefonul să sune.',
  },
  {
    id: '4',
    title: 'Local Business — Leads 4x cu buget fix',
    metric: 'Leads +312%',
    tags: ['Meta Ads', 'UGC', 'Local'],
    business: 'local',
    channel: 'meta',
    assetType: 'ugc',
    outcome: 'cpl',
    challenge: 'Clinică dentară cu buget fix de €1,500/lună. Generau 12 lead-uri/lună cu un CPL de €125. Creative-uri generice, landing page = pagina de contact a site-ului.',
    approach: 'Am produs UGC video cu pacienți reali (cu acord), am construit un mini-funnel cu ofertă clară și social proof local, am optimizat Meta Ads cu broad targeting + creative testing.',
    results: 'De la 12 la 49 lead-uri/lună (+312%) cu același buget. CPL scăzut la €30. Calendarul clinic plin pe 6 săptămâni în avans.',
    testimonial: 'Am un calendar plin și un buget pe care îl controlez. Exact ce aveam nevoie.',
  },
  {
    id: '5',
    title: 'eCommerce Supplements — ROAS 6.2x pe TikTok',
    metric: 'ROAS 6.2x',
    tags: ['TikTok', 'UGC', 'eCommerce'],
    business: 'ecom',
    channel: 'tiktok',
    assetType: 'ugc',
    outcome: 'roas',
    challenge: 'Brand de suplimente care încerca TikTok Ads fără succes. ROAS sub 1x pe primele campanii. Nu aveau creative native pentru platformă.',
    approach: 'Am produs 20+ UGC videos în format nativ TikTok, am structurat contul cu CBO și testare pe hook-uri, am construit un landing page mobile-first cu social proof integrat.',
    results: 'ROAS 6.2x pe TikTok (de la sub 1x). Buget scalat la €8k/lună profitabil. TikTok a devenit canalul #1 de achiziție.',
    testimonial: 'Credeam că TikTok nu funcționează pentru noi. Problema era execuția, nu platforma.',
  },
  {
    id: '6',
    title: 'SaaS — Trial-to-Paid +89% cu funnel optimization',
    metric: 'CVR +89%',
    tags: ['Google', 'Funnel', 'SaaS'],
    business: 'saas',
    channel: 'google',
    assetType: 'static',
    outcome: 'cvr',
    challenge: 'Trial-to-paid conversion rate de 8%. Majoritatea trial-urilor nu ajungeau la momentul AHA. Onboarding-ul era generic.',
    approach: 'Am reconstruit onboarding flow-ul ca un micro-funnel, am implementat triggered emails bazate pe comportament in-app, am optimizat landing page-ul cu demo video și social proof SaaS-specific.',
    results: 'Trial-to-paid CVR crescut de la 8% la 15.1% (+89%). Revenue/user crescut cu 34%. Payback period redus la 2 luni.',
    testimonial: 'Optimizarea funnel-ului a avut mai mult impact decât orice campanie de ads.',
  },
];

export function VaultGrid() {
  const { filters } = useVaultFilters();
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);

  const filtered = caseStudies.filter((study) => {
    if (filters.business && study.business !== filters.business) return false;
    if (filters.channel && study.channel !== filters.channel) return false;
    if (filters.asset && study.assetType !== filters.asset) return false;
    if (filters.outcome && study.outcome !== filters.outcome) return false;
    return true;
  });

  return (
    <>
      <motion.div
        layout
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-4 lg:gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((study) => (
            <motion.div
              key={study.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="col-span-4 md:col-span-3 lg:col-span-4"
            >
              <VaultCard
                title={study.title}
                metric={study.metric}
                tags={study.tags}
                onClick={() => setSelectedStudy(study)}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <div className="text-center py-20">
          <p className="text-body text-white/30">Nu există cazuri pentru filtrele selectate.</p>
        </div>
      )}

      <VaultModal
        study={selectedStudy}
        open={!!selectedStudy}
        onClose={() => setSelectedStudy(null)}
      />
    </>
  );
}

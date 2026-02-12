import { Hero } from '@/components/home/Hero';
import { ProofStrip } from '@/components/home/ProofStrip';
import { RevenueLoop } from '@/components/home/RevenueLoop';
import { CloseCirclePreview } from '@/components/home/CloseCirclePreview';
import { VaultPreview } from '@/components/home/VaultPreview';
import { Method } from '@/components/home/Method';
import { FinalCTA } from '@/components/home/FinalCTA';

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProofStrip />
      <RevenueLoop />
      <CloseCirclePreview />
      <VaultPreview />
      <Method />
      <FinalCTA />
    </>
  );
}

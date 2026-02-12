import { Link } from '@/i18n/navigation';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <Section>
      <div className="text-center space-y-6 py-20">
        <h1 className="text-display text-gradient-brand">404</h1>
        <p className="text-body-lg text-white/50">Pagina nu a fost găsită.</p>
        <Link href="/">
          <Button variant="primary" size="md">Acasă</Button>
        </Link>
      </div>
    </Section>
  );
}

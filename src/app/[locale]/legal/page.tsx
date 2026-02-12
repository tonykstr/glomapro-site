import { useTranslations } from 'next-intl';
import { Section } from '@/components/ui/Section';

export default function LegalPage() {
  const t = useTranslations('Legal');

  return (
    <Section narrow>
      <div className="space-y-16">
        <h1 className="text-h1 text-white/90">{t('pageTitle')}</h1>

        {/* Privacy Policy */}
        <div className="space-y-4">
          <h2 className="text-h2 text-white/80">{t('privacyTitle')}</h2>
          <div className="text-body text-white/50 space-y-3">
            <p>Ultima actualizare: Februarie 2026</p>
            <p>GlomaPro SRL (&quot;GlomaPro&quot;, &quot;noi&quot;, &quot;al nostru&quot;) operează site-ul glomapro.com. Această pagină vă informează despre politicile noastre privind colectarea, utilizarea și divulgarea datelor personale.</p>
            <h3 className="text-h3 text-white/60 mt-6">Date colectate</h3>
            <p>Colectăm următoarele date prin formularul de aplicație și formularul de contact: nume, email, telefon, informații despre afacerea dumneavoastră și preferințe de comunicare.</p>
            <h3 className="text-h3 text-white/60 mt-6">Utilizarea datelor</h3>
            <p>Utilizăm datele colectate exclusiv pentru: a răspunde la aplicațiile și întrebările dumneavoastră, a furniza serviciile solicitate, a îmbunătăți experiența pe site.</p>
            <h3 className="text-h3 text-white/60 mt-6">Stocarea datelor</h3>
            <p>Datele sunt stocate pe servere securizate în Uniunea Europeană și sunt păstrate pe durata relației comerciale plus 3 ani conform legislației în vigoare.</p>
            <h3 className="text-h3 text-white/60 mt-6">Drepturile dumneavoastră</h3>
            <p>Conform GDPR, aveți dreptul de acces, rectificare, ștergere, restricționare și portabilitate a datelor. Pentru exercitarea acestor drepturi, contactați-ne la contact@glomapro.com.</p>
          </div>
        </div>

        {/* Cookie Policy */}
        <div className="space-y-4">
          <h2 className="text-h2 text-white/80">{t('cookiesTitle')}</h2>
          <div className="text-body text-white/50 space-y-3">
            <p>Site-ul utilizează cookies esențiale pentru funcționarea corectă (preferință de limbă, sesiune). Nu utilizăm cookies de tracking terțe fără consimțământul explicit.</p>
            <h3 className="text-h3 text-white/60 mt-6">Cookies esențiale</h3>
            <p>NEXT_LOCALE — stochează preferința de limbă (RO/EN). Strict necesar.</p>
            <h3 className="text-h3 text-white/60 mt-6">Cookies analitice</h3>
            <p>Dacă acceptați, utilizăm cookies analitice anonimizate pentru a înțelege cum este utilizat site-ul. Puteți refuza oricând.</p>
          </div>
        </div>

        {/* Terms */}
        <div className="space-y-4">
          <h2 className="text-h2 text-white/80">{t('termsTitle')}</h2>
          <div className="text-body text-white/50 space-y-3">
            <p>Prin accesarea și utilizarea site-ului glomapro.com, sunteți de acord cu acești termeni.</p>
            <h3 className="text-h3 text-white/60 mt-6">Servicii</h3>
            <p>GlomaPro oferă servicii de consultanță în marketing digital, media buying, video production și funnel creation. Detaliile specifice ale fiecărui angajament sunt stabilite prin contract individual.</p>
            <h3 className="text-h3 text-white/60 mt-6">Proprietate intelectuală</h3>
            <p>Conținutul site-ului (texte, grafice, logo, design) este proprietatea GlomaPro SRL și este protejat de legislația drepturilor de autor.</p>
            <h3 className="text-h3 text-white/60 mt-6">Limitare responsabilitate</h3>
            <p>Informațiile de pe site au caracter informativ. Rezultatele prezentate în case study-uri sunt specifice fiecărui client și nu garantăm rezultate identice.</p>
          </div>
        </div>
      </div>
    </Section>
  );
}

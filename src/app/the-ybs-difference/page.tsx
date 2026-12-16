import { Section, Container } from '@/components/layout/Section';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/motion/Reveal';
import { ComparisonTable } from '@/components/content/ComparisonTable';
import { CommissionCalculator, EnterpriseCalculator } from '@/components/content/CommissionCalculator';
import { CinematicHero } from '@/components/layout/CinematicHero';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { buildMetadata } from '@/lib/metadata';
import { webPageJsonLd } from '@/data/structured-data';
import { comparisonRows } from '@/data/difference';
import shared from '../shared.module.css';
import styles from './page.module.css';

const TITLE = 'YBS Changes Everything';
const DESCRIPTION =
  'Compare income at four YBS Core commission tiers or estimate how much your boutique brokerage could save on operating expenses with YBS Enterprise.';
const PATH = '/the-ybs-difference';

export const metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

export default function DifferencePage() {
  return (
    <>
      <JsonLd data={webPageJsonLd(TITLE, DESCRIPTION, PATH)} />
      <CinematicHero
        centeredCopy
        title="YBS Changes Everything"

        posterSrc="/hero_difference.jpg"
        videoSrc="/videos/hero-difference.mp4"
      />

      <Breadcrumbs items={[{ label: 'YBS Changes Everything', href: '/the-ybs-difference' }]} />

      {/* The only comparison on the site */}
      <Section variant="ivory" className={styles.comparison}>
        <Container>
          <SectionHeader
            className={styles.comparisonHeader}
            title={
              <>
                Traditional Brokerage
                <br />
                vs.
                <br />
                Yacht Broker Services
              </>
            }
          />
          <Reveal variant="clip" duration="signature">
            <ComparisonTable rows={comparisonRows} />
          </Reveal>
        </Container>
      </Section>

      <Section variant="white" className={styles.enterprise}>
        <Container>
          <SectionHeader title="Enterprise Solutions for Boutique Firms" />
          <p className={styles.enterpriseIntro}>Outsource your back office, marketing and closing support while retaining ownership of your brokerage.</p>
          <dl className={styles.pillars}>
            <div><dt>Maintain Your Identity</dt><dd>Keep your existing name, logo and public presence.</dd></div>
            <div><dt>Client Data Ownership</dt><dd>Your firm owns its client lists. They stay private, and you decide what to share with YBS.</dd></div>
            <div><dt>Independent Operations</dt><dd>Set your own business practices and client agreements. Your team controls how it serves clients.</dd></div>
          </dl>
        </Container>
      </Section>

      {/* Compare against your own numbers — the calculator */}
      <Section variant="ivory" id="calculator" className={styles.calculator}>
        <Container>
          <SectionHeader
            title="Enter your numbers, and see the YBS difference"
          />
          <Reveal variant="rise" duration="signature">
            <h3 className={styles.calculatorTitle}>YBS Core <span>Designed for independent brokers</span></h3>
            <CommissionCalculator />
          </Reveal>
          <Reveal variant="rise" duration="signature">
            <h3 className={styles.calculatorTitle} id="enterprise">YBS Enterprise <span>Designed for existing firms</span></h3>
            <EnterpriseCalculator />
          </Reveal>
        </Container>
      </Section>

      <Section variant="charcoal" className={styles.actionSection}>
        <Container narrow>
          <Reveal variant="rise" duration="signature">
            <div className={`${shared.ctaActions} ${styles.actions}`}>
              <Button href="/contact" size="lg">
                Schedule a Confidential Call
              </Button>

            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}

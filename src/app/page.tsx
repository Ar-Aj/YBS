import { CinematicHero } from '@/components/layout/CinematicHero';
import { Section, Container } from '@/components/layout/Section';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/motion/Reveal';
import { CalculatorInvitation } from '@/components/home/CalculatorInvitation';
import { ServicesEcosystem } from '@/components/home/ServicesEcosystem';
import { buildMetadata } from '@/lib/metadata';
import styles from './page.module.css';

export const metadata = buildMetadata({
  title: 'Yacht Broker Services | Independent Yacht Broker Membership',
  description:
    'Explore Core membership for independent yacht brokers and Enterprise back-office, marketing and closing support for established boutique firms.',
  path: '/',
  absolute: true,
});

export default function HomePage() {
  return (
    <>
      <CinematicHero
        title={
          <>
            Be The Architect
            <br />
            of Your Future
          </>
        }
        cursiveTitle

        posterSrc="/hero-home-first-frame.jpg"
        videoSrc="/videos/hero-home.mp4"
        playVideoWithReducedMotion
        mobileVideoSrc="/videos/hero-home-mobile.mp4"
        tabletVideoSrc="/videos/hero-home-tablet.mp4"
        mobileAspect="9 / 16"
        tabletAspect="16 / 9"
        overlayVariant="natural"
      />

      <section className={styles.narrative} aria-label="Your independent brokerage">
        <div className={styles.narrativeInner}>
          <div className={styles.narrativeLeft}>
            <Reveal variant="rise" duration="signature">
              <div className={styles.narrativeContent}>
                <h2>Your Name Above the Door</h2>
                <p className={styles.leadPara}>
                  You&apos;ve earned every client, negotiated every deal, and built trust through
                  years of expertise.
                </p>
                <p>
                  Start your own brokerage under your name, or bring the boutique firm you already lead.
                  Your clients continue to work with you under the brand they know.
                </p>
              </div>
            </Reveal>
          </div>
          <div className={styles.narrativeRight}>
            <Reveal variant="rise" duration="signature" delay={180}>
              <div className={styles.narrativeContent}>
                <h2>Autonomy, Fully Supported</h2>
                <p className={styles.leadPara}>
                  YBS handles the operational mechanics behind your practice, so you can focus on
                  your clients and sales.
                </p>
                <p>
                  We handle listing administration, marketing and closing coordination while you
                  decide how to run your business.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <ServicesEcosystem />

      <CalculatorInvitation />

      <Section variant="charcoal">
        <Container narrow>
          <Reveal variant="rise" duration="signature">
            <div className={styles.finalCta}>
              <h2>Your Future Starts with a Conversation</h2>
              <div className={styles.heroActions}>
                <Button href="/contact" size="lg">
                  Schedule a Confidential Call
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}

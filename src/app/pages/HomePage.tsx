import { Hero } from '../components/Hero';
import { Contact } from '../components/Contact';
import { DomainesCompetence } from '../components/DomainesCompetence';
import { TechnologiesMaitrisees } from '../components/TechnologiesMaitrisees';
import { Statistics } from '../components/Statistics';

export function HomePage() {
  return (
    <>
      <Hero />
      <DomainesCompetence />
      <TechnologiesMaitrisees />
      <Statistics />
      <Contact />
    </>
  );
}

import React from 'react';
import { Lightbulb, Layers3, Sparkles } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import styles from '../PortfolioPage.module.css';

interface ProductInnovationSectionProps { assetBasePath: string; }

const INNOVATION_LANES = [
  { number: '01', title: 'Explore the Opportunity', description: 'We start with the workflow, the people using it and the outcome that would make a meaningful difference.', points: ['Business discovery', 'Workflow mapping', 'Opportunity framing'], Icon: Lightbulb },
  { number: '02', title: 'Prototype What Matters', description: 'Ideas become practical prototypes that can be reviewed, tested and improved before a full product commitment.', points: ['Rapid prototyping', 'User feedback', 'Technical validation'], Icon: Sparkles },
  { number: '03', title: 'Build for the Next Stage', description: 'We shape foundations that can support new modules, changing operations and future intelligent capabilities.', points: ['Modular foundations', 'Connected data', 'Measured evolution'], Icon: Layers3 },
];

export const ProductInnovationSection: React.FC<ProductInnovationSectionProps> = () => (
  <section id="chapter-06-innovation" className={`${styles.sectionDark} ${styles.sectionSubtleBorderTop}`} aria-labelledby="chapter-06-heading">
    <div className={styles.container}>
      <SectionHeading chapterNumber="06" eyebrow="Building What’s Next" title="Innovation With Intent." lead="We explore opportunities that create practical, lasting value — before turning them into the next product, capability or service." headingId="chapter-06-heading" />
      <p className={styles.innovationAsideNote}>Thoughtful experimentation, grounded in real business needs.</p>
      <div className={styles.innovationGrid}>
        {INNOVATION_LANES.map(({ number, title, description, points, Icon }) => <article key={number} className={styles.innovationCard}>
          <div className={styles.innovationContent}>
            <div className={styles.innovationIconRow}><span>{number}</span><Icon size={23} aria-hidden="true" /></div>
            <h3>{title}</h3>
            <p>{description}</p>
            <ul>{points.map((point) => <li key={point}>{point}</li>)}</ul>
          </div>
        </article>)}
      </div>
    </div>
  </section>
);

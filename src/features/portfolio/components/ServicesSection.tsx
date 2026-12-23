import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICE_CATEGORIES } from '../portfolio.data';
import type { ServiceCategory } from '../portfolio.types';
import styles from '../PortfolioPage.module.css';

interface ServicesSectionProps {
  assetBasePath: string;
}

const SWATCHES = [
  { hex: '#341A3F', label: 'Primary' },
  { hex: '#593F6E', label: 'Secondary' },
  { hex: '#9677A1', label: 'Accent' },
  { hex: '#F4D6D9', label: 'Soft' },
  { hex: '#F9F5FC', label: 'Canvas' },
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  assetBasePath,
}) => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [specimenToggleOn, setSpecimenToggleOn] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [selectedCategoryId, setSelectedCategoryId] = useState(
    SERVICE_CATEGORIES[0].id,
  );

  const renderServicesGrid = (category: ServiceCategory) => {
    const isDark = category.theme === 'dark';
    const cardClass = isDark
      ? styles.serviceItemCardDark
      : styles.serviceItemCardLight;
    const gridClass =
      category.services.length === 3
        ? styles.serviceItemsGrid3
        : category.services.length === 4
          ? styles.serviceItemsGrid4
          : category.services.length === 6
            ? styles.serviceItemsGrid3
            : styles.serviceItemsGrid2;

    return (
      <div className={gridClass}>
        {category.services.map((item) => (
          <article key={item.number} className={cardClass}>
            <span className={styles.serviceItemNum}>{item.number}</span>
            <h4 className={styles.serviceItemTitle}>{item.title}</h4>
            <p className={styles.serviceItemDesc}>{item.description}</p>
          </article>
        ))}
      </div>
    );
  };

  return (
    <section
      id="chapter-03-services"
      className={styles.sectionLight}
      aria-labelledby="chapter-03-heading"
    >
      <div className={styles.container}>
        <header className={styles.servicesDeepDiveHeader}>
          <div className={styles.chapterEyebrowRow}>
            <span className={styles.chapterIndex}>03</span>
            <span className={styles.eyebrowDivider} aria-hidden="true" />
            <span className={styles.chapterEyebrow}>Services &amp; Capabilities Deep Dive</span>
          </div>
          <h2 id="chapter-03-heading" className={styles.servicesDeepDiveTitle}>
            {SERVICE_CATEGORIES.find((category) => category.id === selectedCategoryId)?.headline}
          </h2>
        </header>

        <nav
          className={styles.servicesIndexBar}
          aria-label="Jump to service category"
        >
          {SERVICE_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setSelectedCategoryId(category.id)}
              className={`${styles.serviceJumpBtn} ${
                selectedCategoryId === category.id ? styles.serviceJumpBtnActive : ''
              }`}
              aria-pressed={selectedCategoryId === category.id}
            >
              <span className={styles.tabular}>{category.number}</span>
              <span>{category.title}</span>
            </button>
          ))}
        </nav>

        {SERVICE_CATEGORIES.filter((category) => category.id === selectedCategoryId).map((category) => {
          const blockClass = styles.serviceCategoryBlockReference;
          const hasImage =
            Boolean(category.illustrationSrc) && !failedImages[category.id];

          return (
            <article
              key={category.id}
              id={category.id}
              className={blockClass}
              aria-labelledby={`${category.id}-title`}
            >
              {/* Split Header with Visual (Categories 01, 02, 03, 06, 05 Specimen, 07 Architecture) */}
              {hasImage || category.hasDesignSpecimen || category.infrastructureLayers ? (
                <div className={styles.serviceBlockSplit}>
                  <div>
                    <div className={styles.chapterEyebrowRow}>
                      <span className={styles.chapterIndex}>
                        {category.number}
                      </span>
                      <span
                        className={styles.eyebrowDivider}
                        aria-hidden="true"
                      />
                      <span className={styles.chapterEyebrow}>
                        {category.title} · {category.eyebrow}
                      </span>
                    </div>
                    <p
                      className={styles.serviceDetailLead}
                    >
                      {category.lead}
                    </p>
                  </div>

                  {hasImage && category.illustrationSrc ? (
                    <div className={styles.serviceBlockMedia}>
                      <img
                        src={`${assetBasePath}${category.illustrationSrc}`}
                        alt={category.illustrationAlt || category.title}
                        loading="lazy"
                        className={styles.serviceBlockImg}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [category.id]: true,
                          }))
                        }
                      />
                    </div>
                  ) : null}

                  {/* Interactive Brand Design System Specimen (PDF Page 12) */}
                  {category.hasDesignSpecimen ? (
                    <div
                      className={styles.designSpecimenBox}
                      aria-label="Trevyk design system specification preview"
                    >
                      <div className={styles.specimenTop}>
                        <span className={styles.specimenAa}>Aa</span>
                        <div
                          style={{
                            textAlign: 'right',
                            fontSize: '0.8rem',
                            color: '#5A4667',
                          }}
                        >
                          <div style={{ fontWeight: 700, color: '#341A3F' }}>
                            Manrope
                          </div>
                          <div>Headings · 200–800</div>
                          <div
                            style={{
                              fontWeight: 700,
                              color: '#341A3F',
                              marginTop: '0.35rem',
                            }}
                          >
                            Inter
                          </div>
                          <div>Body · 400–600</div>
                        </div>
                      </div>

                      <div className={styles.specimenSwatches}>
                        {SWATCHES.map((swatch) => (
                          <div key={swatch.hex} className={styles.swatchChip}>
                            <div
                              className={styles.swatchColor}
                              style={{ backgroundColor: swatch.hex }}
                            />
                            <span className={styles.swatchHex}>
                              {swatch.hex}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className={styles.specimenControls}>
                        <span
                          style={{
                            display: 'inline-block',
                            padding: '0.4rem 0.95rem',
                            borderRadius: '999px',
                            backgroundColor: '#341A3F',
                            color: '#FFFFFF',
                            fontSize: '0.78rem',
                            fontWeight: 600,
                          }}
                        >
                          Primary
                        </span>
                        <span
                          style={{
                            display: 'inline-block',
                            padding: '0.4rem 0.95rem',
                            borderRadius: '999px',
                            border: '1px solid #341A3F',
                            color: '#341A3F',
                            fontSize: '0.78rem',
                            fontWeight: 600,
                          }}
                        >
                          Secondary
                        </span>
                        <button
                          type="button"
                          onClick={() => setSpecimenToggleOn((v) => !v)}
                          aria-pressed={specimenToggleOn}
                          className={styles.specimenToggleBtn}
                        >
                          <span
                            aria-hidden="true"
                            style={{
                              width: '28px',
                              height: '16px',
                              borderRadius: '999px',
                              backgroundColor: specimenToggleOn
                                ? '#341A3F'
                                : '#D8CCE0',
                              position: 'relative',
                              display: 'inline-block',
                              transition: 'background-color 160ms ease',
                            }}
                          >
                            <span
                              style={{
                                position: 'absolute',
                                top: '2px',
                                left: specimenToggleOn ? '14px' : '2px',
                                width: '12px',
                                height: '12px',
                                borderRadius: '999px',
                                backgroundColor: '#FFFFFF',
                                transition: 'left 160ms ease',
                              }}
                            />
                          </span>
                          <span>
                            {specimenToggleOn ? 'Token Active' : 'Token Paused'}
                          </span>
                        </button>
                      </div>
                    </div>
                  ) : null}

                  {/* Web-Native Infrastructure Architecture Stack (PDF Page 14) */}
                  {category.infrastructureLayers ? (
                    <div>
                      <div className={styles.infraDiagramWrapper}>
                        <div className={styles.infraLayersCol}>
                          {category.infrastructureLayers.map((layer) => {
                            const toneClass =
                              layer.tone === 'lightest'
                                ? styles.infraLayerLightest
                                : layer.tone === 'soft'
                                  ? styles.infraLayerSoft
                                  : layer.tone === 'muted'
                                    ? styles.infraLayerMuted
                                    : styles.infraLayerDeep;
                            return (
                              <div
                                key={layer.name}
                                className={`${styles.infraLayer} ${toneClass}`}
                              >
                                <strong
                                  style={{
                                    fontFamily: 'var(--trevyk-font-heading)',
                                    fontSize: '0.95rem',
                                  }}
                                >
                                  {layer.name}
                                </strong>
                                <span
                                  style={{
                                    fontSize: '0.82rem',
                                    opacity: layer.tone === 'deep' ? 0.9 : 0.78,
                                  }}
                                >
                                  {layer.details}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                        <div
                          className={styles.infraSecurityRail}
                          aria-label={category.infrastructureCrossCuttingLabel}
                        >
                          {category.infrastructureCrossCuttingLabel}
                        </div>
                      </div>
                      {category.infrastructureCaption ? (
                        <p
                          style={{
                            margin: '0.75rem 0 0',
                            fontSize: '0.82rem',
                            color: '#5A4667',
                          }}
                        >
                          {category.infrastructureCaption}
                        </p>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              ) : (
                <div style={{ marginBottom: '1.75rem' }}>
                  <div className={styles.chapterEyebrowRow}>
                    <span className={styles.chapterIndex}>
                      {category.number}
                    </span>
                    <span className={styles.eyebrowDivider} aria-hidden="true" />
                    <span className={styles.chapterEyebrow}>
                      {category.title} · {category.eyebrow}
                    </span>
                  </div>
                  <p
                    className={styles.serviceDetailLead}
                  >
                    {category.lead}
                  </p>
                </div>
              )}

              {/* Knowledge Automation 5-Stage Pipeline (PDF Page 11) */}
              {category.knowledgeSteps ? (
                <div style={{ marginBottom: '2.25rem' }}>
                  <h4
                    style={{
                      fontFamily: 'var(--trevyk-font-heading)',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      letterSpacing: '0.09em',
                      textTransform: 'uppercase',
                      color: '#593F6E',
                      margin: '0 0 0.75rem',
                    }}
                  >
                    How Knowledge Becomes Assistance — The Technology in Plain
                    Terms
                  </h4>
                  <div className={styles.knowledgePipeline}>
                    {category.knowledgeSteps.map((step, idx) => (
                      <div
                        key={step.number}
                        className={`${styles.knowledgeStepCard} ${
                          step.isHighlighted
                            ? styles.knowledgeStepHighlighted
                            : ''
                        }`}
                      >
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                          }}
                        >
                          <span
                            className={styles.tabular}
                            style={{
                              fontFamily: 'var(--trevyk-font-heading)',
                              fontSize: '0.78rem',
                              fontWeight: 700,
                              color: step.isHighlighted ? '#F4D6D9' : '#9677A1',
                            }}
                          >
                            {step.number}
                          </span>
                          {idx < (category.knowledgeSteps?.length || 0) - 1 ? (
                            <ArrowRight
                              size={14}
                              aria-hidden="true"
                              style={{ opacity: 0.45 }}
                            />
                          ) : null}
                        </div>
                        <h5
                          style={{
                            fontFamily: 'var(--trevyk-font-heading)',
                            fontSize: '0.95rem',
                            fontWeight: 700,
                            margin: 0,
                          }}
                        >
                          {step.title}
                        </h5>
                        <p
                          style={{
                            fontSize: '0.84rem',
                            lineHeight: 1.5,
                            margin: 0,
                            color: step.isHighlighted ? '#DFD2E8' : '#5A4667',
                          }}
                        >
                          {step.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              {/* Individual Services Grid */}
              {renderServicesGrid(category)}

              {category.id === 'service-software-engineering' ? (
                <>
                  <div className={styles.webMobileSubsection}>
                    <h4 className={styles.webMobileSubsectionTitle}>
                      Web &amp; Mobile Development
                    </h4>
                    <div className={styles.webMobileGrid}>
                      {(SERVICE_CATEGORIES.find(
                        (item) => item.id === 'service-web-mobile',
                      )?.services || []).map((item) => (
                        <article key={item.number} className={styles.webMobileItem}>
                          <span className={styles.serviceItemNum}>{item.number}</span>
                          <h5 className={styles.serviceItemTitle}>{item.title}</h5>
                          <p className={styles.serviceItemDesc}>{item.description}</p>
                        </article>
                      ))}
                    </div>
                  </div>

                  <div className={styles.serviceDetailBottom}>
                    <div>
                      <h4 className={styles.serviceDetailLabel}>Key Deliverables</h4>
                      <ul className={styles.deliverablesList}>
                        <li>Scoping &amp; functional architecture specification</li>
                        <li>Role-based access &amp; multi-tenant data model</li>
                        <li>REST API &amp; third-party integration connectors</li>
                        <li>Staged deployment, documentation &amp; source handover</li>
                      </ul>
                      <h4 className={styles.serviceDetailLabel}>Practical Use Cases</h4>
                      <ul className={styles.useCasesList}>
                        <li>Multi-institution SaaS ERP platforms</li>
                        <li>Structured B2B catalogues and quotation workflows</li>
                        <li>Operational dashboards replacing spreadsheets</li>
                        <li>Customer and field-service booking portals</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className={styles.serviceDetailLabel}>
                        Frequently Asked Questions — Software &amp; Product
                      </h4>
                      {[
                        'How do you handle existing spreadsheets or disconnected legacy tools?',
                        'Can we launch an initial core module and expand later?',
                        'Do we receive source code and documentation upon handover?',
                      ].map((question, index) => (
                        <div key={question} className={styles.faqItem}>
                          <button
                            type="button"
                            onClick={() => setOpenFaq(openFaq === index ? null : index)}
                            aria-expanded={openFaq === index}
                          >
                            <span>{question}</span>
                            <span aria-hidden>{openFaq === index ? '−' : '+'}</span>
                          </button>
                          {openFaq === index ? (
                            <p>
                              We review the current workflow first, define the smallest useful starting scope, and document the handover so your team can evolve it with confidence.
                            </p>
                          ) : null}
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              ) : null}

              {/* Modern Search Terms Explained (PDF Page 13) */}
              {category.searchTerms ? (
                <div>
                  <h4
                    style={{
                      fontFamily: 'var(--trevyk-font-heading)',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      letterSpacing: '0.09em',
                      textTransform: 'uppercase',
                      color: '#F4D6D9',
                      margin: '2rem 0 0',
                    }}
                  >
                    Modern Search Terms, Explained
                  </h4>
                  <div className={styles.searchTermsGrid}>
                    {category.searchTerms.map((term) => (
                      <div key={term.acronym} className={styles.searchTermCard}>
                        <div style={{ marginBottom: '0.4rem' }}>
                          <span className={styles.searchAcronym}>
                            {term.acronym}
                          </span>
                          <span className={styles.searchFullName}>
                            {term.fullName}
                          </span>
                        </div>
                        <p className={styles.serviceItemDesc}>
                          {term.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              {/* Footer Business Value & Tags */}
              {category.businessValue || category.closingNote || category.tags ? (
                <div className={styles.serviceFooterMeta}>
                  <div>
                    {category.businessValue ? (
                      <p className={styles.businessValueLine}>
                        <span
                          style={{
                            fontSize: '0.74rem',
                            letterSpacing: '0.09em',
                            textTransform: 'uppercase',
                            opacity: 0.72,
                            marginRight: '0.75rem',
                          }}
                        >
                          Business Value
                        </span>
                        {category.businessValue}
                      </p>
                    ) : null}
                    {category.closingNote ? (
                      <p className={styles.businessValueLine}>
                        {category.closingNote}
                      </p>
                    ) : null}
                  </div>

                  {category.tags && category.tags.length > 0 ? (
                    <p className={styles.unboxedMetaList}>
                      {category.tagsLabel ? `${category.tagsLabel}: ` : ''}
                      {category.tags.join(' · ')}
                    </p>
                  ) : null}
                </div>
              ) : null}
            </article>
          );
        })}
      </div>
    </section>
  );
};

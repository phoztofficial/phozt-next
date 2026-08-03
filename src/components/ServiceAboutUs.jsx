import React from 'react';

const PINK = '#D4537E';

const Rule = () => (
  <hr
    style={{
      border: 'none',
      borderTop: '1px solid #f0f0f0',
      margin: '2rem 0',
    }}
  />
);

const SectionLabel = ({ children }) => (
  <p
    style={{
      fontSize: 11,
      letterSpacing: '0.12em',
      textTransform: 'uppercase',
      color: '#999',
      fontWeight: 500,
      marginBottom: '1rem',
    }}
  >
    {children}
  </p>
);

const SectionCard = ({ heading, paragraph, points }) => (
  <div
    style={{
      background: '#fafafa',
      border: '1px solid #f0f0f0',
      borderRadius: 12,
      padding: '1.25rem',
      marginBottom: '0.75rem',
    }}
  >
    {heading && (
      <h2
        style={{
          fontSize: 18,
          fontWeight: 600,
          color: '#111',
          marginBottom: 8,
        }}
      >
        {heading}
      </h2>
    )}

    {/* HTML Paragraph */}
    {paragraph && (
      <div
        style={{
          fontSize: 16,
          color: '#666',
          lineHeight: 1.6,
        }}
        dangerouslySetInnerHTML={{
          __html: paragraph,
        }}
      />
    )}

    {points && points.length > 0 && (
      <ul
        style={{
          marginTop: 12,
          paddingLeft: 18,
        }}
      >
        {points.map((pt, i) => (
          <li
            key={i}
            style={{
              fontSize: 14,
              color: '#555',
              lineHeight: 1.8,
              marginBottom: 4,
            }}
          >
            {pt}
          </li>
        ))}
      </ul>
    )}
  </div>
);

const ServiceAboutUs = ({ content }) => {
  if (!content) return null;

  const {
    mainHeading,
    mainTitle,
    mainDescription,
    subDescription,
    sections = [],
  } = content;

  return (
    <section
      style={{
        width: '100%',
        background: '#fff',
        padding: '3.5rem 1rem',
      }}
    >
      <div
        style={{
          maxWidth: 860,
          margin: '0 auto',
        }}
      >
        {/* Eyebrow */}
        {mainHeading && (
          <p
            style={{
              fontSize: 18,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: PINK,
              fontWeight: 500,
              marginBottom: '0.75rem',
            }}
          >
            {mainHeading}
          </p>
        )}

        {/* Title */}
        {mainTitle && (
          <h2
            style={{
              fontSize: 30,
              fontWeight: 500,
              color: '#111',
              lineHeight: 1.25,
              marginBottom: '1.25rem',
            }}
          >
            {mainTitle}
          </h2>
        )}

        {/* Sub Description */}
        {subDescription && (
          <div
            style={{
              fontFamily: 'Georgia, serif',
              fontSize: 17,
              color: '#555',
              lineHeight: 1.7,
              borderLeft: `2px solid ${PINK}`,
              paddingLeft: '1.25rem',
              marginBottom: '1.75rem',
            }}
            dangerouslySetInnerHTML={{
              __html: subDescription,
            }}
          />
        )}

        {/* Main Description */}
        {mainDescription && (
          <div
            style={{
              fontSize: 16,
              color: '#666',
              lineHeight: 1.9,
              marginBottom: '2.25rem',
            }}
            dangerouslySetInnerHTML={{
              __html: mainDescription,
            }}
          />
        )}

        {/* Dynamic Sections */}
        {sections.length > 0 && (
          <>
            <Rule />
            <SectionLabel>More Details</SectionLabel>

            {sections.map((sec, i) => (
              <SectionCard
                key={sec._id || i}
                {...sec}
              />
            ))}
          </>
        )}

        {/* Footer */}
        <Rule />

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            padding: '1.1rem 1.25rem',
            background: '#fafafa',
            borderRadius: 12,
            border: '1px solid #f0f0f0',
          }}
        >
          <span
            style={{
              fontSize: 26,
              color: PINK,
            }}
          >
            📸
          </span>

          <div>
            <p
              style={{
                fontSize: 13,
                fontWeight: 500,
                color: '#111',
              }}
            >
              Trusted by thousands of families across Bangalore
            </p>

            <span
              style={{
                fontSize: 11,
                color: '#999',
              }}
            >
              Skilled · Creative · Reliable · Affordable · On time
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

ServiceAboutUs.defaultProps = {
  content: null,
};

export default ServiceAboutUs;
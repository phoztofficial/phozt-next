import React from 'react';

const PINK = '#D4537E';

const Rule = () => (
  <hr style={{ border: 'none', borderTop: '1px solid #f0f0f0', margin: '2rem 0' }} />
);

const SectionLabel = ({ children }) => (
  <p style={{ fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#999', fontWeight: 500, marginBottom: '1rem' }}>
    {children}
  </p>
);

const FeatureCard = ({ icon, title, text }) => (
  <div style={{ background: '#fafafa', border: '1px solid #f0f0f0', borderRadius: 12, padding: '1.1rem' }}>
    <div style={{ fontSize: 20, color: PINK, marginBottom: 8 }}>{icon}</div>
    <p style={{ fontSize: 13, fontWeight: 500, color: '#111', marginBottom: 6 }}>{title}</p>
    <p style={{ fontSize: 12, color: '#777', lineHeight: 1.7 }}>{text}</p>
  </div>
);

const whyUs = [
  {
    icon: '🏆', title: 'Expertise & skill',
    text: 'With over 14 years of experience, PHOZT brings unmatched professionalism in children\'s birthday events. Our photographers build rapport with kids and capture genuine expressions at every age — energetic toddlers, shy little ones, and joyful kids alike.',
  },
  {
    icon: '🎬', title: 'Creative storytelling',
    text: 'Every birthday unfolds like a beautiful story — we document it with a narrative approach. From themed décor and setups to candid giggles, the joy of unwrapping gifts, the sparkle while cutting the cake, and warmth of family hugs.',
  },
  {
    icon: '📦', title: 'Tailored packages',
    text: 'Every family and event is unique. PHOZT offers personalised packages for themed parties, home gatherings, banquet celebrations, outdoor shoots, and cake smash sessions — fitted to your needs and budget.',
  },
  {
    icon: '🛡️', title: 'Professionalism & dependability',
    text: 'Punctual, well-equipped, and committed to excellence. Smooth communication, reliable service, and stunning results — so you can enjoy the celebration while we capture every important moment.',
  },
];

const ourServices = [
  {
    icon: '📷', title: 'Full event coverage',
    text: 'From the moment the first guest enters until the final goodbye — games, décor, emotions, cake-cutting moments. Nothing is missed.',
  },
  {
    icon: '🧑‍🤝‍🧑', title: 'Portrait sessions',
    text: 'Beautiful portrait moments — both posed and candid — highlighting your child\'s personality, innocence, and charm. Family portraits included.',
  },
  {
    icon: '❤️', title: 'Candid moments',
    text: 'A tight hug, uncontrollable laughter, a proud smile — spontaneous emotions captured in all their glory.',
  },
  {
    icon: '🎂', title: 'Cake smash sessions',
    text: 'The most fun and messy milestone. We capture every squishy, giggly, frosting-covered moment with creativity and care.',
  },
];

const packages = [
  'Themed birthday parties', 'Small home gatherings',
  'Large banquet celebrations', 'Outdoor birthday shoots',
  'Cake smash sessions', 'Pre-birthday shoots',
];

const steps = [
  { n: 1, title: 'Choose package', sub: 'Pick what fits your event' },
  { n: 2, title: 'Pick a date', sub: 'Schedule your session' },
  { n: 3, title: 'We shoot', sub: 'Relax & enjoy the day' },
  { n: 4, title: 'Get photos', sub: 'Beautifully edited & delivered' },
];

const ServiceAboutUs = ({ content }) => {
  const desc = content?.mainDescription ||
    `A child's birthday is one of the most beautiful milestones in life — a day filled with joy, laughter, and precious moments that deserve to be preserved forever. At PHOZT, we believe every birthday has a story, and our job is to capture it with heart, creativity, and authenticity. Whether it's the innocent smile of a toddler, the excitement of opening gifts, or the magical moment of blowing out candles, we ensure every frame reflects the true spirit of the celebration. For parents, these photographs become treasured memories. For us as photographers, it's an honour to freeze these moments in time with care, skill, and emotion.`;

  return (
    <section style={{ width: '100%', background: '#fff', padding: '3.5rem 1rem' }}>
      <div style={{ maxWidth: 860, margin: '0 auto' }}>

        {/* Eyebrow */}
        <p style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: PINK, fontWeight: 500, marginBottom: '0.75rem' }}>
          Who we are
        </p>

        {/* Title */}
        <h2 style={{ fontSize: 32, fontWeight: 500, color: '#111', lineHeight: 1.2, marginBottom: '1.25rem' }}>
          PHOZT – The best photography service in{' '}
          <span style={{ color: PINK }}>Bangalore</span>
        </h2>

        {/* Pull quote */}
        <p style={{ fontFamily: 'Georgia, serif', fontSize: 18, color: '#555', lineHeight: 1.7, borderLeft: `2px solid ${PINK}`, paddingLeft: '1.25rem', marginBottom: '1.75rem' }}>
          Turning birthday moments into timeless memories.
        </p>

        {/* Body */}
        <p style={{ fontSize: 14, color: '#666', lineHeight: 1.9, marginBottom: '2.25rem' }}>{desc}</p>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', border: '1px solid #f0f0f0', borderRadius: 12, overflow: 'hidden', marginBottom: '2.25rem' }}>
          {[['14+', 'Years of experience'], ['10,000+', 'Happy families'], ['100%', 'On-time delivery']].map(([n, l], i) => (
            <div key={i} style={{ padding: '1.25rem 1rem', textAlign: 'center', borderRight: i < 2 ? '1px solid #f0f0f0' : 'none' }}>
              <div style={{ fontSize: 22, fontWeight: 500, color: PINK }}>{n}</div>
              <div style={{ fontSize: 11, color: '#999', marginTop: 3 }}>{l}</div>
            </div>
          ))}
        </div>

        <Rule />
        <SectionLabel>Why choose PHOZT</SectionLabel>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '2rem' }}>
          {whyUs.map((f, i) => <FeatureCard key={i} {...f} />)}
        </div>

        <Rule />
        <SectionLabel>Our services</SectionLabel>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '2rem' }}>
          {ourServices.map((f, i) => <FeatureCard key={i} {...f} />)}
        </div>

        <Rule />
        <SectionLabel>Photography packages we offer</SectionLabel>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '0.75rem', marginBottom: '2rem' }}>
          {packages.map((p, i) => (
            <div key={i} style={{ border: '1px solid #f0f0f0', borderRadius: 12, padding: '0.9rem 1rem', background: '#fafafa' }}>
              <p style={{ fontSize: 12, color: '#666' }}>{p}</p>
            </div>
          ))}
        </div>

        <Rule />
        <SectionLabel>How to book</SectionLabel>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '0.5rem', position: 'relative', marginBottom: '2rem' }}>
          <div style={{ position: 'absolute', top: 15, left: '12%', right: '12%', height: 1, background: '#f0f0f0' }} />
          {steps.map((s) => (
            <div key={s.n} style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
              <div style={{ width: 30, height: 30, borderRadius: '50%', border: `1px solid ${PINK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px', fontSize: 12, color: PINK, fontWeight: 500, background: '#fff' }}>
                {s.n}
              </div>
              <p style={{ fontSize: 12, fontWeight: 500, color: '#111', marginBottom: 2 }}>{s.title}</p>
              <p style={{ fontSize: 11, color: '#999', lineHeight: 1.5 }}>{s.sub}</p>
            </div>
          ))}
        </div>

        <Rule />
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '1.1rem 1.25rem', background: '#fafafa', borderRadius: 12, border: '1px solid #f0f0f0' }}>
          <span style={{ fontSize: 26, color: PINK }}>📸</span>
          <div>
            <p style={{ fontSize: 13, fontWeight: 500, color: '#111' }}>Trusted by 10,000+ families across Bangalore</p>
            <span style={{ fontSize: 11, color: '#999' }}>Skilled · Creative · Reliable · Affordable · On time</span>
          </div>
        </div>

      </div>
    </section>
  );
};

ServiceAboutUs.defaultProps = { content: null };
export default ServiceAboutUs;
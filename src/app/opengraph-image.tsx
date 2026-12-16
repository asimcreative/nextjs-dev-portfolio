import { ImageResponse } from 'next/og';
import content from '@/content';

// Generated once at build time and saved as a static PNG.
export const dynamic = 'force-static';
export const alt = `${content.site.name}, ${content.site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  const { site, hero } = content;
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: 'radial-gradient(circle at 10% 0%, rgba(0,220,160,0.28), transparent 55%), radial-gradient(circle at 100% 100%, rgba(0,166,125,0.3), transparent 55%), #030807',
          color: '#e6f2ee',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 20,
              background: 'linear-gradient(135deg, #00dca0, #00a67d)',
              color: '#02140e',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 30,
              fontWeight: 800,
            }}
          >
            {site.logoText}
          </div>
          <div style={{ fontSize: 30, color: '#9bb0a9' }}>{site.location}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 88, fontWeight: 800, letterSpacing: -3, lineHeight: 1 }}>{site.name}</div>
          <div style={{ fontSize: 44, marginTop: 18, color: '#00dca0', fontWeight: 700 }}>{site.role}</div>
          <div style={{ fontSize: 28, marginTop: 26, color: '#9bb0a9', maxWidth: 900, lineHeight: 1.35 }}>{hero.intro}</div>
        </div>
        <div style={{ display: 'flex', gap: 14 }}>
          {hero.roles.slice(0, 3).map((role) => (
            <div key={role} style={{ display: 'flex', padding: '10px 22px', borderRadius: 999, border: '2px solid rgba(0,220,160,0.45)', color: '#3be8b6', fontSize: 24 }}>
              {role}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}

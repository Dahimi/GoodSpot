import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const alt = 'GoodSpot - One good deed a day';
export const size = {
  width: 1200,
  height: 630,
};

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 128,
          background: 'linear-gradient(to bottom, #f0fdf4, #dcfce7)',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 48,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 200,
            height: 200,
            borderRadius: '50%',
            background: '#dcfce7',
            marginBottom: 40,
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={100}
            height={100}
            fill="none"
            viewBox="0 0 24 24"
            stroke="#16a34a"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ color: '#166534', fontSize: 72, fontWeight: 'bold' }}>
            GoodSpot
          </div>
          <div style={{ color: '#4b5563', fontSize: 36, marginTop: 16 }}>
            One good deed a day, right where you are
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
 
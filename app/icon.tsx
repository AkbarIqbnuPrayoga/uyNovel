import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const size = { width: 512, height: 512 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#151412',
          borderRadius: '112px',
          border: '12px solid #eeeae1',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 172,
            fontWeight: 800,
            color: '#eeeae1',
            fontFamily: 'serif',
            letterSpacing: '-8px',
          }}
        >
          UY
        </div>
        <div
          style={{
            width: '108px',
            height: '14px',
            borderRadius: '999px',
            background: '#f0461e',
            marginTop: '4px',
            transform: 'rotate(-4deg)',
          }}
        />
      </div>
    ),
    { ...size }
  );
}

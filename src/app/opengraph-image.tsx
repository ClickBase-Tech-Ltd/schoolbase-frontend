import { ImageResponse } from 'next/og'

export const alt = 'SchoolBase school management software for African schools'
export const size = {
  width: 1200,
  height: 630,
}

export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          width: '100%',
          height: '100%',
          padding: 36,
          backgroundColor: '#eef4fc',
        }}
      >
        <div
          style={{
            display: 'flex',
            width: '100%',
            height: '100%',
            overflow: 'hidden',
            borderRadius: 28,
            backgroundColor: '#ffffff',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              width: 710,
              padding: '54px 48px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 54,
                  height: 54,
                  borderRadius: 14,
                  backgroundColor: '#0052cc',
                  color: '#ffffff',
                  fontSize: 30,
                  fontWeight: 800,
                }}
              >
                S
              </div>
              <div style={{ color: '#102a43', fontSize: 32, fontWeight: 750 }}>
                SchoolBase
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  color: '#102a43',
                  fontSize: 57,
                  fontWeight: 800,
                  lineHeight: 1.08,
                }}
              >
                <span>A clearer way to</span>
                <span>run your school.</span>
              </div>
              <div
                style={{
                  marginTop: 22,
                  color: '#52677f',
                  fontSize: 24,
                  lineHeight: 1.4,
                }}
              >
                Connect fees, attendance, results, and parent communication.
              </div>
            </div>

            <div
              style={{
                color: '#0052cc',
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: 2,
              }}
            >
              BUILT FOR SCHOOLS ACROSS WEST AFRICA
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flex: 1,
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 18,
              padding: 34,
              backgroundColor: '#0052cc',
            }}
          >
            <div
              style={{
                marginBottom: 8,
                color: '#d9e8ff',
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: 2,
              }}
            >
              ONE CONNECTED SYSTEM
            </div>
            {[
              ['01', 'Fees and receipts'],
              ['02', 'Attendance and results'],
              ['03', 'Parent communication'],
            ].map(([number, label]) => (
              <div
                key={number}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  padding: '18px 16px',
                  borderRadius: 12,
                  backgroundColor: '#0b45a0',
                  color: '#ffffff',
                  fontSize: 19,
                  fontWeight: 600,
                }}
              >
                <span style={{ color: '#ffd166', fontSize: 14, fontWeight: 800 }}>
                  {number}
                </span>
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    size,
  )
}
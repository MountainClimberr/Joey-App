import { MOOD_COLORS } from '../moods.js'

const INK = '#0f3a42'

// One thumb drawing, turned to show each mood:
// comfortable = thumbs up, neutral = sideways, uncomfortable = thumbs down.
const THUMB_ROTATION = {
  comfortable: 0,
  neutral: -90,
  uncomfortable: 180,
}

// mood: 'comfortable' | 'neutral' | 'uncomfortable' | 'none' (not checked in: gray, dashed)
//       | 'away' (vacation / out sick: calm "paused" mark, no feeling implied)
export function Face({ mood, size = 96 }) {
  const away = mood === 'away'
  const pending = !away && !MOOD_COLORS[mood]
  const line = INK
  const s = { fill: 'none', stroke: line, strokeWidth: 4, strokeLinecap: 'round', strokeLinejoin: 'round' }
  const thin = { ...s, strokeWidth: 3.25 }

  return (
    <svg viewBox="0 0 100 100" width={size} height={size} role="img" aria-label={away ? 'away' : pending ? 'not checked in' : mood}>
      {away ? (
        <>
          <circle cx="50" cy="50" r="46" fill="#e7f0f1" />
          <path d="M42 37 V63 M58 37 V63" {...thin} />
        </>
      ) : pending ? (
        <circle cx="50" cy="50" r="45" fill="#eef2f3" stroke="#b3bfc2" strokeWidth="4" strokeDasharray="7 8" strokeLinecap="round" />
      ) : (
        <>
          <circle cx="50" cy="50" r="46" fill={MOOD_COLORS[mood]} />
          <g transform={`rotate(${THUMB_ROTATION[mood]} 50 50) translate(0 2.5)`} {...thin}>
            <rect x="29" y="47" width="8" height="24" rx="2" />
            <path d="M37 49 L46 36 Q48 33 48 29 V27.5 Q48 24 51.5 24 Q57 24 57 32 Q57 36 55.5 43 H66 Q71 43 70.5 48 L68 66 Q67.5 71 62.5 71 H37" />
          </g>
        </>
      )}
    </svg>
  )
}
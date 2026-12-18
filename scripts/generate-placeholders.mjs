/**
 * Gera os arquivos de EXEMPLO do projeto:
 *  - public/photos/exemplo-1.svg ... exemplo-8.svg  (imagens claramente marcadas como "FOTO DE EXEMPLO")
 *  - public/music/musica-exemplo.wav                  (trilha ambiente original, gerada matematicamente,
 *                                                     sem direitos autorais de terceiros)
 *
 * Uso: npm run placeholders
 * Você pode apagar esses arquivos depois de colocar suas fotos e sua música.
 */
import { writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const photosDir = join(root, 'public', 'photos')
const musicDir = join(root, 'public', 'music')
mkdirSync(photosDir, { recursive: true })
mkdirSync(musicDir, { recursive: true })

/* ---------------------------------------------------------------- fotos */

const palettes = [
  ['#24113F', '#7046B8', '#F1B8D4'],
  ['#160D2B', '#5B3A9A', '#B9A0E8'],
  ['#2A1248', '#8A5CC9', '#F1B8D4'],
  ['#1B1033', '#6A44B0', '#F7F0FF'],
  ['#24113F', '#9B6FD6', '#F1B8D4'],
  ['#170E2E', '#7046B8', '#B9A0E8'],
  ['#2B1546', '#B67BC9', '#F7F0FF'],
  ['#160D2B', '#6B4FC1', '#F1B8D4'],
]

function rand(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

function photoSvg(i, w, h) {
  const [bg, mid, accent] = palettes[(i - 1) % palettes.length]
  const r = rand(i * 977)
  const stars = Array.from({ length: 70 }, () => {
    const x = (r() * w).toFixed(1)
    const y = (r() * h * 0.75).toFixed(1)
    const rad = (r() * 1.6 + 0.3).toFixed(2)
    const o = (r() * 0.7 + 0.2).toFixed(2)
    return `<circle cx="${x}" cy="${y}" r="${rad}" fill="#F7F0FF" opacity="${o}"/>`
  }).join('')
  const moonX = w * (0.25 + r() * 0.5)
  const moonY = h * 0.3
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="Foto de exemplo ${i}">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${bg}"/>
      <stop offset="0.65" stop-color="${mid}"/>
      <stop offset="1" stop-color="${accent}"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#F7F0FF" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#F7F0FF" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#sky)"/>
  ${stars}
  <circle cx="${moonX}" cy="${moonY}" r="${w * 0.2}" fill="url(#glow)"/>
  <circle cx="${moonX}" cy="${moonY}" r="${w * 0.075}" fill="#F7F0FF"/>
  <path d="M0 ${h * 0.82} Q ${w * 0.25} ${h * 0.74} ${w * 0.5} ${h * 0.8} T ${w} ${h * 0.78} V ${h} H 0 Z" fill="${bg}" opacity="0.85"/>
  <rect x="${w * 0.1}" y="${h * 0.5}" width="${w * 0.8}" height="${h * 0.2}" rx="18" fill="${bg}" opacity="0.55"/>
  <text x="50%" y="${h * 0.585}" text-anchor="middle" font-family="Georgia, serif" font-size="${w * 0.06}" letter-spacing="4" fill="#F7F0FF">FOTO DE EXEMPLO ${i}</text>
  <text x="50%" y="${h * 0.645}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${w * 0.032}" fill="#F7F0FF" opacity="0.85">Substitua em public/photos/</text>
</svg>`
}

const sizes = [
  [800, 1000], [800, 1000], [1000, 800], [800, 1000],
  [800, 1000], [1000, 800], [800, 1000], [800, 1000],
]
sizes.forEach(([w, h], idx) => {
  const i = idx + 1
  writeFileSync(join(photosDir, `exemplo-${i}.svg`), photoSvg(i, w, h))
})
console.log('✓ 8 fotos de exemplo geradas em public/photos/')

/* ---------------------------------------------------------------- música */
// Trilha ambiente suave, em loop perfeito de 40 s (4 acordes × 10 s, com sinos delicados).

const SR = 22050
const LOOP = 40
const N = SR * LOOP
const data = new Float32Array(N)

const chords = [
  [174.61, 220.0, 261.63, 329.63], // Fmaj7
  [220.0, 261.63, 329.63, 392.0], // Am7
  [146.83, 174.61, 220.0, 329.63], // Dm9 (sem a 7ª)
  [130.81, 164.81, 196.0, 246.94], // Cmaj7
]
const bellNotes = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5]
const mod = (a, n) => ((a % n) + n) % n

for (let i = 0; i < N; i++) {
  const t = i / SR
  let v = 0
  chords.forEach((notes, k) => {
    const local = mod(t - (10 * k - 5), LOOP)
    if (local < 20) {
      const env = Math.sin((Math.PI * local) / 20) ** 2
      notes.forEach((f, n) => {
        const vib = 1 + 0.0015 * Math.sin(2 * Math.PI * (0.2 + n * 0.05) * local)
        const ph = 2 * Math.PI * f * vib * local
        v += env * (Math.sin(ph) + 0.18 * Math.sin(2 * ph) + 0.06 * Math.sin(3 * ph)) * 0.07
      })
    }
  })
  // sinos: um a cada 2,5 s, com decaimento suave
  for (let b = 0; b < 16; b++) {
    const start = b * 2.5 + 0.8
    const local = mod(t - start, LOOP)
    if (local < 2.2) {
      const f = bellNotes[(b * 5 + (b % 3)) % bellNotes.length]
      const env = Math.exp(-local * 2.4) * Math.min(1, local * 80)
      v += env * (Math.sin(2 * Math.PI * f * local) + 0.3 * Math.sin(2 * Math.PI * f * 2.01 * local)) * 0.05
    }
  }
  data[i] = v
}

let peak = 0
for (const s of data) peak = Math.max(peak, Math.abs(s))
const gain = 0.5 / peak

const buf = Buffer.alloc(44 + N * 2)
buf.write('RIFF', 0)
buf.writeUInt32LE(36 + N * 2, 4)
buf.write('WAVE', 8)
buf.write('fmt ', 12)
buf.writeUInt32LE(16, 16)
buf.writeUInt16LE(1, 20)
buf.writeUInt16LE(1, 22)
buf.writeUInt32LE(SR, 24)
buf.writeUInt32LE(SR * 2, 28)
buf.writeUInt16LE(2, 32)
buf.writeUInt16LE(16, 34)
buf.write('data', 36)
buf.writeUInt32LE(N * 2, 40)
for (let i = 0; i < N; i++) {
  buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, data[i] * gain)) * 32767), 44 + i * 2)
}
writeFileSync(join(musicDir, 'musica-exemplo.wav'), buf)
console.log('✓ música de exemplo gerada em public/music/musica-exemplo.wav')

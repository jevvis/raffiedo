'use client'

import type { CSSProperties, ReactNode } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'

/**
 * Versi cetak / PDF (tombol "PDF" di header). Hanya tampil saat mencetak (@media print di globals.css);
 * di layar disembunyikan sehingga tampilan situs tidak berubah. 11 halaman A4 lanskap, isi dari kamus yang sama dengan situs.
 */
const NAME = 'Raffi Edo Baehaqi, A.Md.T.'
const EMAIL = 'raffibaehaqj@gmail.com'
const PHONE = '+62 899-5159-663'
const LINKEDIN = 'linkedin.com/in/raffiedo'

const INK = '#0a1628'
const PAPER = '#eef5ff'
const BLUE = '#2563eb'
const SKY = '#38bdf8'
const NAVY = '#06172e'
const DEEP = '#0b2f66'
const MUTED = '#51627a'
const OSW = 'var(--font-oswald), Impact, sans-serif'

const TOTAL = 11
const PH = '209.6mm'

function Waves({ c, o }: { c: string; o: number }) {
  return (
    <svg viewBox="0 0 1440 800" preserveAspectRatio="none" style={{ position: 'absolute', left: '-14mm', top: '-13mm', width: '297mm', height: PH, opacity: o }} fill="none" stroke={c} role="presentation">
      <path d="M0 200C300 100 400 300 720 200C1040 100 1140 300 1440 200" strokeWidth="2.4" />
      <path d="M0 400C300 300 400 500 720 400C1040 300 1140 500 1440 400" strokeWidth="2.4" />
      <path d="M0 600C300 500 400 700 720 600C1040 500 1140 700 1440 600" strokeWidth="2.4" />
    </svg>
  )
}

function Page({ n, bg, color = INK, waves, footer = MUTED, children }: { n: number; bg: string; color?: string; waves?: { c: string; o: number }; footer?: string; children: ReactNode }) {
  return (
    <section className="pd-page" style={{ background: bg, color }}>
      <div className="pd-body">
        {waves ? <Waves c={waves.c} o={waves.o} /> : null}
        {children}
      </div>
      <footer className="pd-foot" style={{ color: footer, borderColor: footer, zIndex: 5 }}>
        <span>{NAME.toUpperCase()}</span>
        <span>
          {String(n).padStart(2, '0')} / {String(TOTAL).padStart(2, '0')}
        </span>
      </footer>
    </section>
  )
}

const Tag = ({ children, c = BLUE }: { children: ReactNode; c?: string }) => (
  <p style={{ fontSize: '8pt', letterSpacing: '0.32em', fontWeight: 700, color: c, textTransform: 'uppercase' }}>{children}</p>
)
const Big = ({ children, c = INK, size = '34pt' }: { children: ReactNode; c?: string; size?: string }) => (
  <h2 style={{ fontFamily: OSW, fontSize: size, lineHeight: 1, fontWeight: 700, textTransform: 'uppercase', color: c, margin: '2mm 0 0' }}>{children}</h2>
)
const photo = (src: string, w: string, h: string, extra: CSSProperties = {}): ReactNode => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={src} alt="" style={{ width: w, height: h, objectFit: 'cover', borderRadius: '4mm', ...extra }} />
)
const Bullets = ({ items, size = '9pt', c = MUTED }: { items: string[]; size?: string; c?: string }) => (
  <ul style={{ fontSize: size, lineHeight: 1.42, color: c, paddingLeft: '4mm', listStyle: 'disc', display: 'grid', gap: '1.4mm' }}>
    {items.map((x) => <li key={x}>{x}</li>)}
  </ul>
)
const Chip = ({ children, bg, c = '#fff' }: { children: ReactNode; bg: string; c?: string }) => (
  <span style={{ fontSize: '8pt', fontWeight: 600, background: bg, color: c, borderRadius: '99mm', padding: '1.1mm 3mm', whiteSpace: 'nowrap' }}>{children}</span>
)

export default function PrintDocument() {
  const { t, lang } = useLanguage()
  const en = lang === 'en'
  const metrics: [string, string, string][] = [
    ['3.74', t('metric.ipk'), t('metric.ipk.sub')],
    ['5', t('metric.medal'), t('metric.medal.sub')],
    ['112', t('metric.org'), t('metric.org.sub')],
    ['14', t('metric.toefl'), t('metric.toefl.sub')],
  ]
  const kpp = t('work.1.desc').split('|')
  const sites = ['Rantau (Kalsel)', 'SPUT (Kalsel)', 'APEL (Sumsel)', 'Tram (Sumsel)', 'PKNS (Kaltara)']
  const certIds = [9, 10, 11, 12, 13, 14]

  return (
    <div className="print-doc" lang={lang}>
      {/* 1 sampul */}
      <Page n={1} bg={NAVY} color="#fff" waves={{ c: SKY, o: 0.12 }} footer="#7fa6d8">
        <div style={{ position: 'absolute', right: '4mm', bottom: 0, width: '118mm', height: '150mm', background: BLUE, borderRadius: '6mm 6mm 0 0' }} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/profile.png" alt="" style={{ position: 'absolute', right: '10mm', bottom: 0, height: '150mm', width: 'auto' }} />
        <Tag c={SKY}>{t('hero.role1')}</Tag>
        <svg viewBox="0 0 700 150" style={{ width: '128mm', marginTop: '6mm' }} role="img" aria-label="PORTFOLIO">
          <defs>
            <linearGradient id="pdg" x1="0" x2="1">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="1" stopColor={SKY} />
            </linearGradient>
          </defs>
          <text x="0" y="128" fontFamily="Oswald, Impact, sans-serif" fontWeight="700" fontSize="165" textLength="690" lengthAdjust="spacingAndGlyphs" fill="url(#pdg)">PORTFOLIO</text>
        </svg>
        <p style={{ fontFamily: OSW, fontSize: '64pt', fontWeight: 700, lineHeight: 1, color: SKY, margin: '2mm 0 0' }}>2026</p>
        <p style={{ fontFamily: OSW, fontSize: '24pt', fontWeight: 600, textTransform: 'uppercase', marginTop: '10mm', letterSpacing: '0.03em', maxWidth: '150mm', lineHeight: 1.15 }}>{NAME}</p>
        <p style={{ fontSize: '10pt', maxWidth: '112mm', marginTop: '4mm', lineHeight: 1.55, color: '#cfe0f7' }}>{t('hero.tagline')}</p>
      </Page>

      {/* 2 tentang */}
      <Page n={2} bg={BLUE} color="#fff" waves={{ c: '#fff', o: 0.1 }} footer="#cfe0ff">
        <Tag c="#cfe0ff">{t('about.label')}</Tag>
        <Big c="#fff" size="38pt">{t('about.title')}</Big>
        <p style={{ fontSize: '10.5pt', lineHeight: 1.62, maxWidth: '240mm', marginTop: '7mm' }}>{t('about.bio1')}</p>
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: '10mm', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '5mm' }}>
          {metrics.map(([v, l, s]) => (
            <div key={l} style={{ background: NAVY, borderRadius: '4mm', padding: '6mm 6mm 5mm' }}>
              <p style={{ fontFamily: OSW, fontSize: '40pt', fontWeight: 700, lineHeight: 1, color: SKY }}>{v}</p>
              <p style={{ fontSize: '8pt', letterSpacing: '0.2em', fontWeight: 700, marginTop: '2mm' }}>{l}</p>
              <p style={{ fontSize: '8pt', color: '#9db9e0', marginTop: '1.5mm', lineHeight: 1.4 }}>{s}</p>
            </div>
          ))}
        </div>
      </Page>

      {/* 3 pendidikan */}
      <Page n={3} bg={PAPER} waves={{ c: BLUE, o: 0.07 }}>
        <Tag>{t('education.label')}</Tag>
        <Big size="38pt">{t('education.title')}</Big>
        <div style={{ marginTop: '9mm', display: 'grid', gridTemplateColumns: '1.25fr 0.8fr 0.8fr', gap: '6mm' }}>
          <div>
            <div style={{ background: '#fff', borderRadius: '5mm', padding: '8mm', borderLeft: `3mm solid ${BLUE}` }}>
              <p style={{ fontSize: '8pt', letterSpacing: '0.3em', fontWeight: 700, color: BLUE }}>{t('education.1.period')} · {t('education.1.status')}</p>
              <p style={{ fontFamily: OSW, fontSize: '22pt', fontWeight: 700, textTransform: 'uppercase', marginTop: '2mm', lineHeight: 1.1 }}>{t('education.1.institution')}</p>
              <p style={{ fontSize: '12pt', fontWeight: 600, color: BLUE, marginTop: '1mm' }}>{t('education.1.program')}</p>
              <p style={{ fontSize: '10pt', color: MUTED, marginTop: '2mm' }}>{t('education.degreeLabel')}: {t('education.1.degree')}</p>
              <p style={{ fontSize: '9.5pt', lineHeight: 1.55, marginTop: '4mm', color: MUTED }}>{t('education.1.desc')}</p>
            </div>
            <div style={{ marginTop: '5mm', background: NAVY, color: '#fff', borderRadius: '5mm', padding: '6mm 8mm', display: 'flex', alignItems: 'center', gap: '8mm' }}>
              <p style={{ fontFamily: OSW, fontSize: '44pt', fontWeight: 700, lineHeight: 1, color: SKY }}>3.74</p>
              <p style={{ fontSize: '9.5pt', color: '#d8e6f8', lineHeight: 1.5 }}>{t('education.1.h3')}<br />{t('education.1.h4')}</p>
            </div>
          </div>
          {photo('/galeri/edu-1-1.jpg', '100%', '128mm', { objectPosition: '50% 25%' })}
          {photo('/galeri/edu-1-2.jpg', '100%', '128mm', { objectPosition: '50% 25%' })}
        </div>
      </Page>

      {/* 4 pengalaman utama: KPP */}
      <Page n={4} bg="#fff" waves={{ c: BLUE, o: 0.06 }}>
        <Tag>{t('work.label')}</Tag>
        <div style={{ display: 'grid', gridTemplateColumns: '1.7fr 1fr', gap: '8mm', marginTop: '2mm' }}>
          <div>
            <p style={{ fontSize: '8pt', letterSpacing: '0.25em', color: BLUE, fontWeight: 700 }}>{t('work.1.period')} · {t('work.1.loc')}</p>
            <Big size="23pt">{t('work.1.inst')}</Big>
            <p style={{ fontSize: '12pt', fontWeight: 600, color: BLUE, marginTop: '1mm' }}>{t('work.1.role')}</p>
            <p style={{ fontSize: '10pt', color: MUTED, marginTop: '0.5mm' }}>{t('work.1.sub')}</p>
            <div style={{ marginTop: '3mm', display: 'flex', flexWrap: 'wrap', gap: '1.6mm' }}>
              {sites.map((s) => <Chip key={s} bg={BLUE}>{s}</Chip>)}
            </div>
            <div style={{ marginTop: '5mm' }}><Bullets items={kpp} size="10.2pt" /></div>
          </div>
          <div style={{ display: 'grid', gap: '4mm', gridTemplateRows: 'repeat(3, 1fr)', height: '158mm' }}>
            {[1, 2, 3].map((n) => <div key={n} style={{ position: 'relative' }}>{photo(`/galeri/work-1-${n}.jpg`, '100%', '100%', { position: 'absolute', inset: 0 })}</div>)}
          </div>
        </div>
      </Page>

      {/* 5 pengalaman lain */}
      <Page n={5} bg={PAPER} waves={{ c: BLUE, o: 0.08 }}>
        <Tag>{t('work.label')}</Tag>
        <Big size="30pt">{en ? 'Earlier Experience' : 'Pengalaman Sebelumnya'}</Big>
        <div style={{ marginTop: '8mm', display: 'grid', gridTemplateColumns: '1fr 1.15fr', gap: '7mm' }}>
          <div style={{ background: '#fff', borderRadius: '5mm', padding: '7mm', borderLeft: `3mm solid ${BLUE}` }}>
            <p style={{ fontSize: '8pt', letterSpacing: '0.25em', color: BLUE, fontWeight: 700 }}>{t('work.2.period')} · {t('work.2.loc')}</p>
            <p style={{ fontFamily: OSW, fontSize: '17pt', fontWeight: 700, textTransform: 'uppercase', marginTop: '1.5mm' }}>{t('work.2.inst')}</p>
            <p style={{ fontSize: '11pt', fontWeight: 600, color: BLUE, marginTop: '0.5mm' }}>{t('work.2.role')}</p>
            <p style={{ fontSize: '8.6pt', color: MUTED, marginTop: '0.5mm' }}>{t('work.2.sub')}</p>
            <div style={{ marginTop: '3.5mm' }}><Bullets items={t('work.2.desc').split('|')} size="10pt" /></div>
          </div>
          <div style={{ background: NAVY, color: '#fff', borderRadius: '5mm', padding: '7mm' }}>
            <p style={{ fontSize: '8pt', letterSpacing: '0.25em', color: SKY, fontWeight: 700 }}>{t('work.3.period')} · {t('work.3.loc')}</p>
            <p style={{ fontFamily: OSW, fontSize: '17pt', fontWeight: 700, textTransform: 'uppercase', marginTop: '1.5mm' }}>{t('work.3.inst')}</p>
            <p style={{ fontSize: '11pt', fontWeight: 600, color: SKY, marginTop: '0.5mm' }}>{t('work.3.role')}</p>
            <p style={{ fontSize: '8.6pt', color: '#a9c2e6', marginTop: '0.5mm' }}>{t('work.3.sub')}</p>
            <div style={{ marginTop: '3.5mm' }}><Bullets items={t('work.3.desc').split('|')} size="9.2pt" c="#cfe0f7" /></div>
            <div style={{ marginTop: '4mm', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '3mm' }}>
              {[1, 2, 3].map((n) => photo(`/galeri/work-3-${n}.jpg`, '100%', '30mm', { borderRadius: '3mm' }))}
            </div>
          </div>
        </div>
      </Page>

      {/* 6 hasil karya */}
      <Page n={6} bg={DEEP} color="#fff" waves={{ c: SKY, o: 0.1 }} footer="#9db9e0">
        <Tag c={SKY}>{t('karya.label')}</Tag>
        <Big c="#fff" size="28pt">{t('karya.title')}</Big>
        <div style={{ marginTop: '7mm', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6mm' }}>
          {[1, 2, 3].map((n) => (
            <div key={n} style={{ background: '#0d2a52', borderRadius: '4mm', padding: '4mm' }}>
              {photo(`/galeri/karya-${n}-1.jpg`, '100%', '52mm', { borderRadius: '3mm' })}
              <p style={{ fontFamily: OSW, fontSize: '15pt', fontWeight: 700, textTransform: 'uppercase', marginTop: '3mm' }}>{t(`karya.${n}.inst`)}</p>
              <p style={{ fontSize: '8.6pt', color: SKY, fontWeight: 600, marginTop: '0.5mm', lineHeight: 1.35 }}>{t(`karya.${n}.sub`)}</p>
              <div style={{ marginTop: '2.5mm' }}><Bullets items={t(`karya.${n}.desc`).split('|').slice(0, 2)} size="7.8pt" c="#cfe0f7" /></div>
            </div>
          ))}
        </div>
      </Page>

      {/* 7 organisasi */}
      <Page n={7} bg={PAPER} waves={{ c: BLUE, o: 0.07 }}>
        <Tag>{t('proj.label')}</Tag>
        <Big size="30pt">{t('proj.title')}</Big>
        <div style={{ marginTop: '6mm', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '5mm' }}>
          {[1, 2, 3, 4].map((n, i) => (
            <div key={n} style={{ background: i % 3 === 0 ? NAVY : '#fff', color: i % 3 === 0 ? '#fff' : INK, borderRadius: '4mm', padding: '6mm 7mm', display: 'grid', gridTemplateColumns: [1, 2, 4].includes(n) ? '1fr 34mm' : '1fr', gap: '5mm', minHeight: '66mm' }}>
              <div>
                <p style={{ fontSize: '7.5pt', letterSpacing: '0.22em', fontWeight: 700, color: i % 3 === 0 ? SKY : BLUE }}>{t(`proj.${n}.period`)}</p>
                <p style={{ fontFamily: OSW, fontSize: '14pt', fontWeight: 700, textTransform: 'uppercase', marginTop: '1mm', lineHeight: 1.15 }}>{t(`proj.${n}.inst`)}</p>
                <p style={{ fontSize: '9.5pt', fontWeight: 600, color: i % 3 === 0 ? SKY : BLUE, marginTop: '0.5mm' }}>{t(`proj.${n}.role`)}</p>
                <div style={{ marginTop: '2mm' }}><Bullets items={t(`proj.${n}.desc`).split('|').slice(0, 3)} size="8.6pt" c={i % 3 === 0 ? '#cfe0f7' : MUTED} /></div>
              </div>
              {[1, 2, 4].includes(n) && photo(`/galeri/proj-${n}-1.jpg`, '34mm', '50mm', { borderRadius: '3mm' })}
            </div>
          ))}
        </div>
      </Page>

      {/* 8 penghargaan dan lomba */}
      <Page n={8} bg="#fff" waves={{ c: BLUE, o: 0.05 }}>
        <Tag>{t('awards.label')}</Tag>
        <Big size="28pt">{t('awards.title')}</Big>
        <div style={{ marginTop: '6mm', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '6mm 7mm' }}>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <div key={n} style={{ background: PAPER, borderRadius: '3.5mm', padding: '6mm 6mm', borderLeft: `2.6mm solid ${n <= 4 ? BLUE : SKY}` }}>
              <p style={{ fontSize: '8pt', letterSpacing: '0.2em', fontWeight: 700, color: BLUE }}>{t(`award.${n}.cat`)} · {t(`award.${n}.year`)}</p>
              <p style={{ fontSize: '11.5pt', fontWeight: 700, marginTop: '1.2mm', lineHeight: 1.25 }}>{t(`award.${n}.title`)}</p>
              <p style={{ fontSize: '9pt', color: MUTED, marginTop: '1mm' }}>{t(`award.${n}.issuer`)}</p>
            </div>
          ))}
        </div>
      </Page>

      {/* 9 sertifikat dan pelatihan */}
      <Page n={9} bg={PAPER} waves={{ c: BLUE, o: 0.07 }}>
        <Tag>{t('awards.label')}</Tag>
        <Big size="28pt">{en ? 'Training & Certificates' : 'Pelatihan & Sertifikat'}</Big>
        <div style={{ marginTop: '6mm', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '5mm' }}>
          {certIds.map((n) => (
            <div key={n}>
              <div style={{ background: '#fff', border: `0.4mm solid #d5e3f7`, borderRadius: '3mm', padding: '2mm', height: '56mm', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/galeri/cert-${n}.jpg`} alt="" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
              </div>
              <p style={{ fontSize: '8.4pt', fontWeight: 700, marginTop: '2mm', lineHeight: 1.3 }}>{t(`award.${n}.title`)}</p>
              <p style={{ fontSize: '7.4pt', color: MUTED, marginTop: '0.8mm', lineHeight: 1.35 }}>{t(`award.${n}.issuer`)} · {t(`award.${n}.year`)}</p>
            </div>
          ))}
        </div>
      </Page>

      {/* 10 keahlian */}
      <Page n={10} bg={NAVY} color="#fff" waves={{ c: SKY, o: 0.1 }} footer="#7fa6d8">
        <Tag c={SKY}>{t('skills.label')}</Tag>
        <Big c="#fff" size="32pt">{t('skills.title')}</Big>
        <div style={{ marginTop: '6mm', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '6mm' }}>
          {[1, 2].map((n) => (
            <div key={n} style={{ background: '#0d2a52', borderRadius: '4mm', padding: '5mm 6mm' }}>
              <p style={{ fontSize: '8pt', letterSpacing: '0.25em', color: SKY, fontWeight: 700 }}>{t(`skills.card${n}.tag`)}</p>
              <div style={{ marginTop: '3mm', display: 'flex', flexWrap: 'wrap', gap: '1.8mm' }}>
                {t(`skills.card${n}.tags`).split('|').map((x) => <Chip key={x} bg="#143a70">{x}</Chip>)}
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: '5mm', display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '4mm' }}>
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} style={{ background: '#0d2a52', borderRadius: '3mm', padding: '3.5mm' }}>
              <p style={{ fontFamily: OSW, fontSize: '13pt', fontWeight: 700, color: SKY }}>{String(n).padStart(2, '0')}</p>
              <p style={{ fontSize: '8.6pt', fontWeight: 700, marginTop: '0.5mm', lineHeight: 1.25 }}>{t(`personal.soft.${n}.t`)}</p>
            </div>
          ))}
        </div>
        <p style={{ marginTop: '5mm', fontSize: '9pt', color: '#cfe0f7', lineHeight: 1.6 }}>
          <b style={{ color: SKY }}>Software:</b> Microsoft Excel · Word · PowerPoint · Project · AutoCAD · Autodesk Revit · Civil 3D · Infraworks · Surfer · HEC-RAS
        </p>
        <p style={{ marginTop: '1.5mm', fontSize: '9pt', color: '#cfe0f7' }}>
          <b style={{ color: SKY }}>{t('about.toefl')}:</b> {t('about.toefl.val')}
        </p>
      </Page>

      {/* 11 kontak */}
      <Page n={11} bg={BLUE} color="#fff" waves={{ c: '#fff', o: 0.12 }} footer="#cfe0ff">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/profile.png" alt="" style={{ position: 'absolute', right: '10mm', bottom: 0, height: '130mm', width: 'auto' }} />
        <Tag c="#cfe0ff">{t('contact.label')}</Tag>
        <p style={{ fontFamily: OSW, fontSize: '56pt', fontWeight: 700, lineHeight: 1, textTransform: 'uppercase', marginTop: '3mm' }}>{t('contact.title')}</p>
        <p style={{ fontSize: '11pt', maxWidth: '135mm', marginTop: '5mm', lineHeight: 1.6 }}>{t('contact.subtitle')}</p>
        <div style={{ marginTop: '10mm', display: 'grid', gap: '4mm', maxWidth: '120mm' }}>
          {[['WhatsApp', PHONE], ['Email', EMAIL], ['LinkedIn', LINKEDIN]].map(([k, v]) => (
            <div key={k} style={{ background: NAVY, borderRadius: '99mm', padding: '4mm 9mm' }}>
              <p style={{ fontSize: '7.5pt', letterSpacing: '0.25em', color: SKY, fontWeight: 700 }}>{k}</p>
              <p style={{ fontSize: '12.5pt', fontWeight: 700, marginTop: '0.5mm' }}>{v}</p>
            </div>
          ))}
        </div>
      </Page>
    </div>
  )
}

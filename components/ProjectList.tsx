'use client'

import { useLanguage } from '@/contexts/LanguageContext'

const palette = ['bg-blue-600', 'bg-sky-600', 'bg-indigo-600', 'bg-blue-700', 'bg-cyan-700', 'bg-sky-700']
const colorFor = (tech: string) => palette[tech.split('').reduce((a, c) => a + c.charCodeAt(0), 0) % palette.length]

const projects = [
  {
    number: '01',
    title: { id: "Production Group Leader, PT Kalimantan Prima Persada", en: "Production Group Leader, PT Kalimantan Prima Persada" },
    description: { id: "Memimpin operator, menerapkan rencana kerja sesuai target, memastikan K3, dan membuat laporan produksi harian.", en: "Leads operators, implements work plans against targets, ensures HSE compliance, and prepares daily production reports." },
    framework: "PT KALIMANTAN PRIMA PERSADA, AGUSTUS 2024 — SEKARANG",
    techStack: ["Leadership", "HSE"],
  },
  {
    number: '02',
    title: { id: "Pengujian Lab Mekanika Tanah", en: "Soil Mechanics Lab Testing" },
    description: { id: "Speedy Moisture Content, CBR Field, CBR Lab, dan DCPT di lokasi kerja.", en: "Speedy Moisture Content, CBR Field, CBR Lab, and DCPT at the work site." },
    framework: "PT KALIMANTAN PRIMA PERSADA, 2024 — 2026",
    techStack: ["CBR", "DCPT"],
  },
  {
    number: '03',
    title: { id: "Group Leader Road Hauling Maintenance", en: "Road Hauling Maintenance Group Leader" },
    description: { id: "Pemeliharaan dan perbaikan jalan hauling di beberapa segmen pada Site APEL dan Site Sungai Puting.", en: "Maintenance and repair of hauling roads across several segments at APEL Site and Sungai Puting Site." },
    framework: "SITE APEL BANYUASIN 2026, SITE SUNGAI PUTING 2025",
    techStack: ["Maintenance", "Site"],
  },
  {
    number: '04',
    title: { id: "General Affairs Officer, PT Andalan Mitra Kencana", en: "General Affairs Officer, PT Andalan Mitra Kencana" },
    description: { id: "Administrasi SDM, penggajian, serta pelaporan dan pembayaran pajak untuk tenaga kerja di lapangan.", en: "HR administration, payroll, and tax reporting and payment for field workforce." },
    framework: "PT ANDALAN MITRA KENCANA, JANUARI — MEI 2024",
    techStack: ["HR", "Payroll"],
  },
  {
    number: '05',
    title: { id: "Magang Penggantian Jembatan Callender Hamilton", en: "Callender Hamilton Bridge Replacement Internship" },
    description: { id: "Pemasangan Steel Box Girder 60 m dan 40 m, Lead Rubber Bearing, CCSP, pilecap, dan deckslab di Jembatan Ngujang 1.", en: "Installation of 60 m and 40 m Steel Box Girders, Lead Rubber Bearings, CCSP, pilecap, and deckslab at Ngujang 1 Bridge." },
    framework: "PT BUKAKA TEKNIK UTAMA TBK, JULI — AGUSTUS 2023",
    techStack: ["Steel Box Girder", "LRB"],
  },
  {
    number: '06',
    title: { id: "Ketua Acara Balsa Bridge Competition, Civil Expo 11.0", en: "Event Chair, Balsa Bridge Competition, Civil Expo 11.0" },
    description: { id: "Memimpin kepanitiaan lomba jembatan dengan 112 tim peserta (sekitar 336 mahasiswa) dan final langsung di kampus.", en: "Led the bridge competition committee with 112 teams (around 336 students) and an on-campus final." },
    framework: "HIMPUNAN MAHASISWA SIPIL, POLINES, 2023",
    techStack: ["Event Chair", "112 Teams"],
  },
  {
    number: '07',
    title: { id: "Ketua Acara HUT HMS 2022", en: "Event Chair, HMS Anniversary 2022" },
    description: { id: "Kegiatan edukasi dan donasi di Panti Asuhan Pucanggading serta acara HUT di Politeknik Negeri Semarang.", en: "Education activities and a donation at Pucanggading Orphanage, plus the anniversary event at Politeknik Negeri Semarang." },
    framework: "HIMPUNAN MAHASISWA SIPIL, POLINES, 2022",
    techStack: ["Event Chair", "Community"],
  },
  {
    number: '08',
    title: { id: "Wakil Ketua Acara Wisuda Jurusan Teknik Sipil 2022", en: "Deputy Event Chair, Civil Engineering Department Graduation 2022" },
    description: { id: "Wisuda jurusan di hotel Patra Semarang yang dihadiri Direktur, dosen, dan mahasiswa tingkat akhir.", en: "Department graduation at Hotel Patra Semarang, attended by the Director, lecturers, and final-year students." },
    framework: "HIMPUNAN MAHASISWA SIPIL, POLINES, 2022",
    techStack: ["Deputy Chair", "Graduation"],
  },
  {
    number: '09',
    title: { id: "Juara 2 Sel Budaya (Productivity) dan Juara 3 Sel Budaya (Safety)", en: "2nd Place Sel Budaya (Productivity) and 3rd Place Sel Budaya (Safety)" },
    description: { id: "Penghargaan lomba budaya kerja tingkat site SPUT: Productivity (2025) dan Safety (2026).", en: "Work-culture competition awards at the SPUT site: Productivity (2025) and Safety (2026)." },
    framework: "SITE SPUT, PT KALIMANTAN PRIMA PERSADA, 2025 — 2026",
    techStack: ["Safety", "Productivity"],
  },
  {
    number: '10',
    title: { id: "Juara 3 Design Thinking dan 5 Besar QCP", en: "3rd Place Design Thinking and Top 5 QCP" },
    description: { id: "Juara 3 lomba Design Thinking dan 5 besar Quality Control Project antar site (2025).", en: "3rd place in Design Thinking and top 5 in the Quality Control Project among sites (2025)." },
    framework: "PT KALIMANTAN PRIMA PERSADA, 2025",
    techStack: ["Design Thinking", "QCP"],
  },
  {
    number: '11',
    title: { id: "Juara 2 Civil Bridge Competition Funday", en: "2nd Place Civil Bridge Competition Funday" },
    description: { id: "Juara 2 lomba jembatan balsa di Politeknik Negeri Semarang.", en: "2nd place in the balsa bridge contest at Politeknik Negeri Semarang." },
    framework: "POLITEKNIK NEGERI SEMARANG, 2023",
    techStack: ["Bridge", "Award"],
  },
]

export default function ProjectList() {
  const { lang } = useLanguage()
  const en = lang === 'en'

  return (
    <section id="technical" className="py-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <p className="text-xs tracking-[0.3em] uppercase text-[var(--muted)] mb-3">{en ? 'OPERATIONS & ENGINEERING PORTFOLIO' : 'PORTOFOLIO OPERASIONAL & TEKNIK SIPIL'}</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-3">{en ? 'Production Leadership, Projects & Awards' : 'Kepemimpinan Produksi, Proyek & Penghargaan'}</h2>
          <p className="text-[var(--muted)] text-sm max-w-lg">
            {en
              ? 'A record of production leadership, civil engineering work, organizational leadership, and awards.'
              : 'Rekam jejak kepemimpinan produksi, pekerjaan teknik sipil, kepemimpinan organisasi, dan penghargaan.'}
          </p>
        </div>

        <div className="divide-y divide-[var(--card-border)]">
          {projects.map((project) => (
            <div
              key={project.number}
              className="group flex items-start gap-4 md:gap-8 py-6 hover:bg-[var(--card-bg)] hover:px-4 rounded-lg transition-all duration-300"
            >
              <span className="text-[var(--muted)] text-sm font-semibold mt-1 shrink-0 w-8 font-sans">{project.number}</span>

              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-base mb-1">{project.title[lang]}</h3>
                <p className="text-[var(--muted)] text-sm mb-2 leading-relaxed">{project.description[lang]}</p>
                <p className="text-[var(--muted)] text-xs tracking-wider uppercase mb-3 font-semibold">{project.framework}</p>
                <div className="flex flex-wrap items-center gap-2">
                  {project.techStack.map((tech) => (
                    <span key={tech} className={`px-2.5 py-1 rounded-md text-white text-[10px] font-semibold tracking-wide ${colorFor(tech)}`}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="text-[var(--muted)] group-hover:text-[var(--foreground)] transition-colors mt-1 shrink-0">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12l5 5l10 -10" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

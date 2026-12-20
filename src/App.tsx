import { useEffect, useState } from 'react'
import './index.css'

/* ── Types ───────────────────────────────── */
type Lang = 'ja' | 'en'

type InquiryKey =
  | ''
  | 'exhibition'
  | 'workshop'
  | 'consulting'
  | 'portrait'
  | 'other'
  | 'photolas'

interface WorkItem {
  id: number
  title: string
  titleEn: string
  src: string
  meta: string
}

interface FeaturedGalleryItem {
  src: string
  labelJa: string
  labelEn: string
}

interface ProjectItem {
  num: string
  labelJa: string
  labelEn: string
  titleJa: string
  titleEn: string
  subtitleJa?: string
  subtitleEn?: string
  descJa: string
  descEn: string
  imgSrc?: string
  gallery?: FeaturedGalleryItem[]
  href?: string
  ctaJa?: string
  ctaEn?: string
  featured?: boolean
  statusBadgeJa?: string
  statusBadgeEn?: string
  placeholderClass?: string
}

interface CurrentCvItem {
  statusJa: string
  statusEn: string
  date: string
  categoryJa: string
  categoryEn: string
  titleJa: string
  titleEn: string
  venueJa: string
  venueEn: string
  detailJa: string
  detailEn: string
  href?: string
}

interface PastCvItem {
  date: string
  categoryJa: string
  categoryEn: string
  textJa: string
  textEn: string
  href?: string
}

interface OfferItem {
  num: string
  titleEn: string
  titleJa: string
  descJa: string
  descEn: string
  guideLabelJa: string
  guideLabelEn: string
  guideValueJa: string
  guideValueEn: string
  noteJa?: string
  noteEn?: string
  tags: string[]
  inquiryKey: InquiryKey
}

/* ── Pure Wet Plate Works (21 works, 100% monochrome wet plate) ── */
const WORKS: WorkItem[] = [
  { id: 301, title: '記憶の解像 — Mesh I', titleEn: 'Resolution of Memory — Mesh I', src: '/images/works/kioku-mesh-profile.jpg', meta: 'Wet Plate (2026)' },
  { id: 302, title: 'Portrait on the Path', titleEn: 'Portrait on the Path', src: '/images/works/portrait-mountain-path.jpg', meta: 'Wet Plate (2026)' },
  { id: 303, title: '記憶の解像 — Mesh II', titleEn: 'Resolution of Memory — Mesh II', src: '/images/works/kioku-mesh-shadow.jpg', meta: 'Wet Plate (2026)' },
  { id: 304, title: '記憶の解像 — Mesh III', titleEn: 'Resolution of Memory — Mesh III', src: '/images/works/kioku-mesh-gaze.jpg', meta: 'Wet Plate (2026)' },
  { id: 305, title: '記憶の解像 — Window', titleEn: 'Resolution of Memory — Window', src: '/images/works/kioku-window-lock.jpg', meta: 'Wet Plate (2026)' },
  { id: 306, title: '記憶の解像 — Mesh IV', titleEn: 'Resolution of Memory — Mesh IV', src: '/images/works/kioku-mesh-fragment.jpg', meta: 'Wet Plate (2026)' },
  { id: 307, title: '記憶の解像 — Blinds', titleEn: 'Resolution of Memory — Blinds', src: '/images/works/kioku-blinds.jpg?v=2', meta: 'Wet Plate (2026)' },
  { id: 104, title: 'Seated Portrait', titleEn: 'Seated Portrait', src: '/images/works/portrait-tatami-185.jpg', meta: '185×185mm Wet Plate (2026)' },
  { id: 308, title: '記憶の解像 — Afterimage', titleEn: 'Resolution of Memory — Afterimage', src: '/images/works/kioku-light-blur.jpg', meta: 'Wet Plate (2026)' },
  { id: 105, title: 'Glass Jar Study', titleEn: 'Glass Jar Study', src: '/images/works/plum-jar-92.jpg', meta: '92×92mm Wet Plate (2026)' },
  { id: 101, title: 'まどにうつす', titleEn: 'Reflections on Window Glass', src: '/images/works/ohara-landscape.jpg', meta: '8×10 Wet Plate (2022)' },
  { id: 102, title: 'Boy on Tatami', titleEn: 'Boy on Tatami', src: '/images/works/boy-portrait.jpg', meta: '140×140mm Wet Plate (2026)' },
  { id: 103, title: 'Skateboard', titleEn: 'Skateboard', src: '/images/works/skateboard.jpg', meta: '140×140mm Wet Plate (2026)' },
  { id: 2, title: 'Portrait of an Artist', titleEn: 'Portrait of an Artist', src: '/images/works/work4.jpg', meta: 'Wet Plate' },
  { id: 4, title: 'Kyoto Street', titleEn: 'Kyoto Street', src: '/images/works/work1.jpg', meta: '8×10 Wet Plate (2025)' },
  { id: 8, title: 'Canal and Bridge', titleEn: 'Canal and Bridge', src: '/images/works/work7.jpg', meta: '8×10 Wet Plate (2025)' },
  { id: 106, title: 'Portrait', titleEn: 'Portrait', src: '/images/works/portrait-92.jpg', meta: '92×92mm Wet Plate (2026)' },
  { id: 107, title: 'Winter Tree', titleEn: 'Winter Tree', src: '/images/works/winter-tree.jpg', meta: '8×10 Wet Plate (2025)' },
  { id: 13, title: 'Workspace', titleEn: 'Workspace', src: '/images/works/work8.jpg', meta: '8×10 Wet Plate (2025)' },
  { id: 14, title: 'Portrait of a Girl', titleEn: 'Portrait of a Girl', src: '/images/works/work9.jpg', meta: '8×10 Wet Plate (2025)' },
  { id: 15, title: 'Village Road', titleEn: 'Village Road', src: '/images/works/work10.jpg', meta: '8×10 Wet Plate (2025)' },
]

/* ── Projects (1 Featured + 6 Grid = balanced 1 + 2×3) ── */
const PROJECTS: ProjectItem[] = [
  {
    num: 'P.01',
    labelJa: 'Core Artwork / 代表作',
    labelEn: 'Core Artwork',
    titleJa: '記憶の解像',
    titleEn: 'Resolution of Memory',
    subtitleJa: '網戸と透明ガラス原板で問いかける、記憶と認識の境界。',
    subtitleEn: 'Questioning the boundary between memory and perception through mesh and glass.',
    descJa:
      'あえてピントを手前の網戸に合わせ、奥に立つ人の輪郭を溶かす。表面の細部を削ぎ落とすことで、かえって対象の本質や「気配」が立ち現れる——。1851年の透明なガラス湿板原板（アンブロタイプ）と古建具「葦簀戸（よしず戸）」を用い、光と空気を透かしながら空間に自立する記憶像を探求する表現の核。（2026年〜）',
    descEn:
      'By deliberately focusing on a fine mesh screen in front of the subject, surface details dissolve while a quiet presence emerges. Combining 19th-century clear-glass wet plate collodion (ambrotype) with traditional Japanese reed doors (yoshizudo), this ongoing body of work investigates how memory takes physical form in light and space. (2026–)',
    imgSrc: '/images/works/kioku-mesh-profile.jpg',
    gallery: [
      { src: '/images/works/kioku-mesh-profile.jpg', labelJa: '記憶の解像 I', labelEn: 'Resolution of Memory I' },
      { src: '/images/works/kioku-mesh-shadow.jpg', labelJa: '記憶の解像 II', labelEn: 'Resolution of Memory II' },
      { src: '/images/works/kioku-mesh-gaze.jpg', labelJa: '記憶の解像 III', labelEn: 'Resolution of Memory III' },
      { src: '/images/works/kioku-mesh-fragment.jpg', labelJa: '記憶の解像 IV', labelEn: 'Resolution of Memory IV' },
    ],
    href: 'https://note.com/lucky_stork4592/n/n527430619d13',
    ctaJa: 'Read Statement（Note） →',
    ctaEn: 'Read Statement (JP / Note) →',
    featured: true,
  },
  {
    num: 'P.02',
    labelJa: 'Art Unit / アートユニット',
    labelEn: 'Art Unit',
    titleJa: 'エトカゲ（小枝繁昭 × 本田優生）',
    titleEn: 'ETOKAGE (Shigeaki Koeda × Yuuki Honda)',
    descJa:
      '現代美術家・小枝繁昭氏と結成した共創ユニット。ガラス上の絵画（「絵」）と19世紀の湿板写真（「影＝写影」）を交差させ、14cmのガラス原板と90cmの大判プリントを往還する。鎌倉画廊『座して眺める』にて初発表。（2026年〜）',
    descEn:
      'Collaborative art unit formed with contemporary artist Shigeaki Koeda. Crossing hand-painted glass ("E") with 19th-century wet plate collodion ("Kage"), moving between 14cm glass plates and 90cm large-format prints. Premiered at Kamakura Gallery. (2026–)',
    imgSrc: '/images/projects/koeda-collab.jpg',
    href: 'https://note.com/lucky_stork4592/n/nfb906fb56d7f',
  },
  {
    num: 'P.03',
    labelJa: 'Series / コアシリーズ',
    labelEn: 'Core Series',
    titleJa: 'The Wolf Series',
    titleEn: 'The Wolf Series',
    descJa:
      'すでに姿を消したニホンオオカミの「不在と気配」を森の暗がりから追いかけるアートワーク。見えざる物語と深い沈黙を写し出す継続シリーズ。（2023年〜）',
    descEn:
      'An ongoing series tracing the quiet absence and lingering presence of the extinct Japanese wolf in the mountain forests—capturing unseen narratives and deep silence. (2023–)',
    imgSrc: '/images/wolf/wolf2.jpg',
  },
  {
    num: 'P.04',
    labelJa: 'Collaboration / 共同制作',
    labelEn: 'Collaboration',
    titleJa: '現代浮世絵 × 湿板写真',
    titleEn: 'Contemporary Ukiyo-e × Wet Plate',
    descJa:
      '現代浮世絵師・水縹憂柊（空次）氏との共創プロジェクト。『硝子浮世絵三枚絵』および湿板ポートレートを大阪・西福寺にて展示。デジタル表現を1851年の古典技法でガラス板へ定着させる特注制作にも対応。（2026年〜）',
    descEn:
      'Collaboration with contemporary ukiyo-e artist Kuji (Minahada Yushu), exhibited at Saifuku-ji Temple in Osaka. Translating contemporary visual work into tangible 19th-century glass plates. (2026–)',
    imgSrc: '/images/projects/kuji-collab.jpg',
    href: 'https://note.com/lucky_stork4592/n/na8e1086d7be7',
  },
  {
    num: 'P.05',
    labelJa: 'Technical Support / 国際協働',
    labelEn: 'International Support',
    titleJa: 'Kiana Bates × Tintype',
    titleEn: 'Kiana Bates × Tintype',
    descJa:
      'アメリカの写真家 Kiana Bates 氏による、真夏の大阪での8×10大判ティンタイプ制作プロジェクト。京都アトリエでの処方設計・暗室技術サポートおよび現場協働。（2026年）',
    descEn:
      'Chemistry formulation, darkroom logistics, and on-site technical support in Kyoto and Osaka for US photographer Kiana Bates’s 8×10 large-format tintype project. (2026)',
    imgSrc: '/images/projects/kiana-tintype.jpg',
    href: 'https://note.com/lucky_stork4592/n/nda33b05138bf',
  },
  {
    num: 'P.06',
    labelJa: 'Archive / 記憶の定着',
    labelEn: 'Archival Project',
    titleJa: 'まどにうつす',
    titleEn: 'Reflections on Window Glass',
    descJa:
      '取り壊しが決まった地元の古い公民館。かつてそこにあった日常の記憶を、建物の窓ガラスそのものへ湿板写真として定着させ、物質として後世に残すドキュメンタリー。（2022年）',
    descEn:
      'A documentary project fixing the fading memories of a local community hall slated for demolition directly onto its salvaged window panes using wet plate collodion. (2022)',
    imgSrc: '/images/projects/madoniutsusu.jpg',
    href: 'https://note.com/lucky_stork4592/n/ne09e975f4dfd',
  },
  {
    num: 'P.07',
    labelJa: 'Instrument / 移動暗室',
    labelEn: 'Mobile Atelier',
    titleJa: 'Mobile Darkroom — 移動暗室',
    titleEn: 'Mobile Darkroom',
    descJa:
      '暗室のない場所へ、1851年の暗室ごと出向く。バンを改装した移動式湿板暗室を構築中。寺社・ギャラリー・屋外イベントでのライブ実演、ワークショップ、現地アーカイブ撮影へと表現の場を拡張する。',
    descEn:
      'Bringing an 1851 darkroom anywhere. Currently building a custom mobile wet-plate darkroom van in Kyoto for on-site archival shooting, live demonstrations, and workshops at temples, galleries, and outdoor festivals.',
    imgSrc: '/images/works/winter-tree.jpg',
    statusBadgeJa: 'In Progress — Winter 2026–27',
    statusBadgeEn: 'In Progress — Winter 2026–27',
  },
]

/* ── CV: Current & Upcoming (Featured) ───── */
const CURRENT_CV: CurrentCvItem[] = [
  {
    statusJa: '公開中',
    statusEn: 'Featured',
    date: '2026.12',
    categoryJa: 'Media',
    categoryEn: 'Media',
    titleJa: 'AlternativePhotography.com × InMyDarkroom 特集記事掲載',
    titleEn: 'AlternativePhotography.com × InMyDarkroom — Featured Darkroom',
    venueJa: '執筆：Malin Fabbri（AlternativePhotography.com 編集長）',
    venueEn: 'Written by Malin Fabbri, Editor of AlternativePhotography.com',
    detailJa:
      'イタリア発の世界の暗室アーカイブ『InMyDarkroom』との特集記事にて、京都・大原の湿板暗室がオルタナティブ・プロセスの一例として写真5枚とともに紹介されました。',
    detailEn:
      'Featured alongside darkrooms in Melbourne, Paris, Berlin, and Italy with five photographs highlighting wet plate collodion work on glass plates in Kyoto.',
    href: 'https://www.alternativephotography.com/in-my-darkroom/',
  },
  {
    statusJa: '開催中',
    statusEn: 'On View',
    date: '2026.11.21 – 12.26',
    categoryJa: 'Exhibition',
    categoryEn: 'Exhibition',
    titleJa: '鎌倉画廊『座して眺める』（小枝繁昭 個展）',
    titleEn: 'Kamakura Gallery — Shigeaki Koeda "Sitting and Gazing"',
    venueJa: '鎌倉画廊（神奈川県鎌倉市鎌倉山）',
    venueEn: 'Kamakura Gallery, Kanagawa',
    detailJa:
      '現代美術家・小枝繁昭氏との共創アートユニット『エトカゲ（絵と影）』として、14cmの湿板ガラス原板と90cm大判プリントを組み合わせた作品を初発表。',
    detailEn:
      'Premiering collaborative works as art unit ETOKAGE (Shigeaki Koeda × Yuuki Honda), pairing 14cm glass wet-plate originals with 90cm large-format monochrome prints.',
    href: 'https://note.com/lucky_stork4592/n/nfb906fb56d7f',
  },
]

/* ── CV: Past (Minimal 1-line archive) ───── */
const PAST_CV: PastCvItem[] = [
  {
    date: '2026.11',
    categoryJa: 'Exhibition',
    categoryEn: 'Exhibition',
    textJa: '西福寺『百鬼夜行 〜お寺 De night〜』水縹憂柊（空次）氏コラボ展示（大阪・池田）',
    textEn: 'Saifuku-ji Temple — Wet-Plate Ukiyo-e Collaboration with Kuji (Osaka)',
    href: 'https://note.com/lucky_stork4592/n/na8e1086d7be7',
  },
  {
    date: '2026.07',
    categoryJa: 'Support',
    categoryEn: 'Support',
    textJa: 'Kiana Bates 8×10 Tintype Project — 処方設計・暗室技術サポート（京都・大阪）',
    textEn: 'Kiana Bates 8×10 Tintype Project — Chemistry & Darkroom Support (Kyoto / Osaka)',
    href: 'https://note.com/lucky_stork4592/n/nda33b05138bf',
  },
  {
    date: '2022',
    categoryJa: 'Archive',
    categoryEn: 'Archive',
    textJa: '『まどにうつす』戸寺町公民館 廃ガラス・アーカイブプロジェクト（京都・大原）',
    textEn: '"Reflections on Window Glass" — Salvaged-Glass Archive (Ohara, Kyoto)',
    href: 'https://note.com/lucky_stork4592/n/ne09e975f4dfd',
  },
]

/* ── Offer & Commissions (Artist-first 3 pillars) ── */
const OFFERS: OfferItem[] = [
  {
    num: '01',
    titleEn: 'Exhibition & Collaboration',
    titleJa: '展示・共同制作・特注ガラス湿板',
    descJa:
      'ギャラリー・美術館での展示企画、他分野のアーティスト・クリエイター・ブランドとのコラボレーション、既存作品やデジタル表現のガラス湿板化（特注制作）を承ります。',
    descEn:
      'Exhibitions at galleries and museums, interdisciplinary collaborations with artists and brands, and bespoke glass wet-plate editions translating visual works into tangible plates.',
    guideLabelJa: '料金目安',
    guideLabelEn: 'Fee Guide',
    guideValueJa: '内容・規模に応じてご相談',
    guideValueEn: 'Upon consultation',
    tags: ['Exhibition', 'Collaboration', 'Bespoke Plate'],
    inquiryKey: 'exhibition',
  },
  {
    num: '02',
    titleEn: 'Workshop, Live Demo & Consulting',
    titleJa: 'WS・ライブ実演・湿板／暗室導入サポート',
    descJa:
      '湿板写真ワークショップや寺社・アートイベントでのライブ実演（移動暗室完成後は暗室ごと出張対応）に加え、国内外の作家・教育機関・写真館に向けた湿板立ち上げ・暗室設計の伴走サポートを行います。',
    descEn:
      'Wet-plate workshops and live demonstrations (including mobile darkroom deployment once completed), alongside end-to-end darkroom design, chemistry setup, and project support for artists, schools, and studios.',
    guideLabelJa: '料金目安',
    guideLabelEn: 'Fee Guide',
    guideValueJa: '初回オンライン相談 ¥5,500（税込）〜 ／ WS・伴走支援はお見積もり',
    guideValueEn: 'Initial online session ¥5,500 (tax incl.) / Custom quote for workshops & projects',
    tags: ['Workshop', 'Live Demo', 'Darkroom Support'],
    inquiryKey: 'workshop',
  },
  {
    num: '03',
    titleEn: 'Portrait & Commission',
    titleJa: '湿板ポートレート・記念撮影',
    descJa:
      '経営者・アーティストの肖像、人生の節目やご家族の記録を、100年残る世界に1枚のガラス原板（アンブロタイプ）として丁寧に制作します。',
    descEn:
      'One-of-a-kind glass ambrotype portraits for artists, founders, families, and life milestones—crafted by hand to endure for generations.',
    guideLabelJa: '料金目安',
    guideLabelEn: 'Fee Guide',
    guideValueJa: '湿板ポートレート ¥66,000（税込）〜',
    guideValueEn: 'Wet plate portrait from ¥66,000 (tax incl.)',
    noteJa: '※デジタルでのポートレート・建築・記録撮影のご相談も承ります。不定期撮影会のご案内は Instagram にて発信しています。',
    noteEn: 'Digital portrait, architectural, and documentary commissions are also available upon request. Pop-up sessions are announced on Instagram.',
    tags: ['Wet Plate Portrait', 'Commission', 'Digital Available'],
    inquiryKey: 'portrait',
  },
]

const INQUIRY_OPTIONS: { key: InquiryKey; ja: string; en: string }[] = [
  { key: 'exhibition', ja: '展示・コラボレーション・特注制作のご相談', en: 'Exhibition / Collaboration / Bespoke Plate' },
  { key: 'workshop', ja: 'ワークショップ・ライブ実演のご相談', en: 'Workshop / Live Demonstration' },
  { key: 'consulting', ja: '湿板導入・暗室設計サポート（初回相談含む）', en: 'Wet Plate & Darkroom Consulting' },
  { key: 'portrait', ja: '湿板ポートレート・記念撮影のご依頼', en: 'Wet Plate Portrait / Commission' },
  { key: 'other', ja: 'デジタル撮影・その他のお問い合わせ', en: 'Digital Photography / Other Inquiries' },
  { key: 'photolas', ja: 'Photolas について（掲載修正・スポット推薦等）', en: 'About Photolas (Updates / Suggestions)' },
]

/* ── Hooks ───────────────────────────────── */
function useTheme() {
  const [theme, setTheme] = useState<'dark' | 'light'>('light')
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])
  const toggle = () => setTheme(t => (t === 'dark' ? 'light' : 'dark'))
  return { theme, toggle }
}

function useLang() {
  const [lang, setLang] = useState<Lang>('ja')
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])
  const toggle = () => setLang(l => (l === 'ja' ? 'en' : 'ja'))
  return { lang, toggle }
}

/* ── Nav ─────────────────────────────────── */
function Nav({
  theme,
  toggleTheme,
  lang,
  toggleLang,
}: {
  theme: 'dark' | 'light'
  toggleTheme: () => void
  lang: Lang
  toggleLang: () => void
}) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const close = () => setOpen(false)

  return (
    <>
      <nav className={`nav${scrolled ? ' scrolled' : ''}`}>
        <div className="nav__inner">
          <a href="#top" className="nav__logo" onClick={close}>
            <img src="/logo.png" alt="蟹と狼.art ロゴ" style={{ height: '32px', width: 'auto' }} />
            <span className="nav__logo-text">
              蟹と狼<span>.art</span>
            </span>
          </a>
          <div className="nav__right">
            <div className="nav__links">
              <a href="#projects">Projects</a>
              <a href="#works">Works</a>
              <a href="#cv">CV</a>
              <a href="#offer">Offer</a>
              <a href="#about">About</a>
              <a href="https://photolas.org" target="_blank" rel="noopener noreferrer">
                Photolas ↗
              </a>
              <a href="#contact" className="nav__contact-btn">
                Contact
              </a>
            </div>
            <div className="nav__controls">
              <button
                type="button"
                className="lang-toggle"
                onClick={toggleLang}
                aria-label={lang === 'ja' ? 'Switch to English' : '日本語に切り替え'}
              >
                <span className={lang === 'ja' ? 'active' : ''}>JP</span>
                <span className="lang-toggle__sep">/</span>
                <span className={lang === 'en' ? 'active' : ''}>EN</span>
              </button>
              <button
                type="button"
                className="theme-toggle"
                onClick={toggleTheme}
                aria-label={lang === 'ja' ? 'テーマ切替' : 'Toggle theme'}
              >
                {theme === 'dark' ? '☀' : '☽'}
              </button>
              <button
                type="button"
                className="nav__hamburger"
                aria-label="Menu"
                aria-expanded={open}
                onClick={() => setOpen(v => !v)}
              >
                <span style={open ? { transform: 'rotate(45deg) translate(4px,4px)' } : {}} />
                <span style={open ? { opacity: 0 } : {}} />
                <span style={open ? { transform: 'rotate(-45deg) translate(4px,-4px)' } : {}} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className={`nav__mobile${open ? ' open' : ''}`}>
        <a href="#projects" onClick={close}>Projects</a>
        <a href="#works" onClick={close}>Works</a>
        <a href="#cv" onClick={close}>CV</a>
        <a href="#offer" onClick={close}>Offer</a>
        <a href="#about" onClick={close}>About</a>
        <a href="https://photolas.org" target="_blank" rel="noopener noreferrer" onClick={close}>
          Photolas ↗
        </a>
        <a href="#contact" onClick={close}>Contact</a>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <button type="button" className="lang-toggle" onClick={toggleLang}>
            <span className={lang === 'ja' ? 'active' : ''}>JP</span>
            <span className="lang-toggle__sep">/</span>
            <span className={lang === 'en' ? 'active' : ''}>EN</span>
          </button>
          <button
            type="button"
            className="theme-toggle"
            onClick={() => {
              toggleTheme()
              close()
            }}
          >
            {theme === 'dark' ? '☀' : '☽'}
          </button>
        </div>
      </div>
    </>
  )
}

/* ── Hero (English subtitle & statement only) ── */
function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__bg-img" />
      <div className="hero__overlay" />
      <div className="hero__grid" />
      <div className="hero__content">
        <p className="hero__eyebrow">KANI TO OKAMI — KYOTO</p>
        <h1 className="hero__title">蟹と狼</h1>
        <p className="hero__subtitle">Yuuki Honda — Wet Plate Photographer, Kyoto</p>
        <p className="hero__statement">Fixing quiet presence onto glass.</p>
      </div>
      <div className="hero__scroll" aria-hidden="true">
        Scroll
      </div>
    </section>
  )
}

/* ── Projects (Lead Section — Featuring 記憶の解像) ── */
function ProjectCard({ project, lang }: { project: ProjectItem; lang: Lang }) {
  const isJa = lang === 'ja'
  const [activeSlide, setActiveSlide] = useState(0)
  const label = isJa ? project.labelJa : project.labelEn
  const title = isJa ? project.titleJa : project.titleEn
  const subtitle = isJa ? project.subtitleJa : project.subtitleEn
  const desc = isJa ? project.descJa : project.descEn
  const badge = isJa ? project.statusBadgeJa : project.statusBadgeEn
  const cta = isJa ? project.ctaJa || 'Read More →' : project.ctaEn || 'Read More →'

  if (project.featured && project.imgSrc) {
    const slides = project.gallery && project.gallery.length > 0
      ? project.gallery
      : [{ src: project.imgSrc, labelJa: title, labelEn: title }]
    const currentSlide = slides[activeSlide] || slides[0]

    return (
      <article className="project-card project-card--featured is-static">
        <div className="project-card--featured-inner">
          <div className="project-card--featured-visual">
            <img
              src={currentSlide.src}
              alt={isJa ? currentSlide.labelJa : currentSlide.labelEn}
              className="project-card--featured-img"
              decoding="async"
            />
            {slides.length > 1 && (
              <div className="featured-thumbs" role="tablist" aria-label={title}>
                {slides.map((slide, idx) => (
                  <button
                    key={slide.src}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeSlide}
                    aria-label={isJa ? slide.labelJa : slide.labelEn}
                    className={`featured-thumb${idx === activeSlide ? ' active' : ''}`}
                    onClick={() => setActiveSlide(idx)}
                  >
                    <img src={slide.src} alt="" loading="lazy" decoding="async" />
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="project-card--featured-content">
            <span className="project-card--featured-num">{project.num}</span>
            <p className="project-card__label">{label}</p>
            <h3
              className="project-card__title"
              style={{ fontSize: 'clamp(1.7rem, 2.8vw, 2.4rem)', marginBottom: '0.65rem' }}
            >
              {title}
            </h3>
            {subtitle && <p className="project-card--featured-sub">{subtitle}</p>}
            <p className="project-card__desc" style={{ maxWidth: '46ch', fontSize: '0.84rem', lineHeight: 1.9 }}>
              {desc}
            </p>
            {project.href && (
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="project-card--featured-btn"
              >
                {cta}
              </a>
            )}
          </div>
        </div>
      </article>
    )
  }

  const CardWrapper = project.href ? 'a' : 'article'
  const linkProps = project.href
    ? { href: project.href, target: '_blank', rel: 'noopener noreferrer' }
    : {}

  return (
    <CardWrapper
      className={`project-card ${project.href ? 'is-link' : 'is-static'}`}
      {...linkProps}
    >
      <div
        className={`project-card__img ${project.placeholderClass || ''}${badge ? ' is-muted' : ''}`}
        style={
          project.imgSrc
            ? {
                backgroundImage: `url(${project.imgSrc})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
              }
            : {}
        }
      />
      <div className="project-card__overlay">
        <p className="project-card__label">{label}</p>
        <h3 className="project-card__title">{title}</h3>
        <p className="project-card__desc">{desc}</p>
        {project.href && (
          <span className="project-card__readmore">
            {isJa ? '詳細を読む（Note） ↗' : 'Read Note (JP) ↗'}
          </span>
        )}
      </div>
      {badge && <span className="project-status-badge">{badge}</span>}
      <span className="project-card__num">{project.num}</span>
    </CardWrapper>
  )
}

function Projects({ lang }: { lang: Lang }) {
  const isJa = lang === 'ja'
  return (
    <section id="projects" className="projects section-pad">
      <div className="container">
        <div className="projects__header">
          <div>
            <p className="section-label">
              {isJa ? 'Projects / 制作・表現の核' : 'Projects / Selected Bodies of Work'}
            </p>
            <h2 style={{ fontSize: 'clamp(2rem,4vw,3.5rem)', fontWeight: 300 }}>
              Ongoing <em style={{ fontStyle: 'italic', color: 'var(--rust-red)' }}>Work</em>
            </h2>
          </div>
          <p>
            {isJa ? (
              <>
                ガラス湿板を核とした作品制作・共同制作・<br />
                移動暗室プロジェクト。
              </>
            ) : (
              <>
                Wet-plate collodion artworks, collaborations,<br />
                and an upcoming mobile darkroom atelier.
              </>
            )}
          </p>
        </div>
        <div className="projects__grid">
          {PROJECTS.map(project => (
            <ProjectCard key={project.num} project={project} lang={lang} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Selected Works (100% Pure Wet Plate) ── */
function Works({ lang }: { lang: Lang }) {
  const isJa = lang === 'ja'
  const [lightbox, setLightbox] = useState<WorkItem | null>(null)
  const [showAll, setShowAll] = useState(false)

  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null)
    }
    window.addEventListener('keydown', fn)
    return () => window.removeEventListener('keydown', fn)
  }, [])

  const INITIAL_COUNT = 9
  const displayedWorks = showAll ? WORKS : WORKS.slice(0, INITIAL_COUNT)

  return (
    <section id="works" className="works section-pad">
      <div className="container">
        <div className="section-header-inline">
          <div>
            <p className="section-label">
              {isJa ? 'Selected Works / 湿板作品' : 'Selected Works / Wet Plate Collodion'}
            </p>
            <h2 style={{ fontSize: 'clamp(2rem,4vw,3.5rem)', fontWeight: 300 }}>
              Glass &amp; Silver
            </h2>
          </div>
          <p className="section-header-inline__note">
            {isJa
              ? '1851年のコロジオン湿板技法で一点ずつ手焼きしたガラス原板作品群。'
              : 'Hand-poured 19th-century wet plate collodion ambrotypes on glass.'}
          </p>
        </div>

        <div className="works__grid">
          {displayedWorks.map(work => {
            const title = isJa ? work.title : work.titleEn
            return (
              <button
                type="button"
                className="works__item"
                key={work.id}
                onClick={() => setLightbox(work)}
                aria-label={title}
              >
                <div className="works__item-inner">
                  <img
                    src={work.src}
                    alt={title}
                    className="works__item-img"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="works__item-overlay">
                  <p className="works__item-label">{work.meta}</p>
                  <p className="works__item-title">{title}</p>
                </div>
              </button>
            )
          })}
        </div>

        {WORKS.length > INITIAL_COUNT && (
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <button
              type="button"
              className="works__more-btn"
              onClick={() => setShowAll(v => !v)}
            >
              {showAll
                ? isJa
                  ? '表示をたたむ ↑'
                  : 'Show Less ↑'
                : isJa
                  ? `すべての湿板作品を見る（+${WORKS.length - INITIAL_COUNT}） ↓`
                  : `View More Works (+${WORKS.length - INITIAL_COUNT}) ↓`}
            </button>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="lightbox"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label={isJa ? lightbox.title : lightbox.titleEn}
        >
          <div className="lightbox__inner" onClick={e => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox__close"
              onClick={() => setLightbox(null)}
            >
              Close ✕
            </button>
            <img
              src={lightbox.src}
              alt={isJa ? lightbox.title : lightbox.titleEn}
              style={{
                width: '100%',
                maxHeight: '72vh',
                objectFit: 'contain',
                borderRadius: '2px',
                display: 'block',
                margin: '0 auto',
              }}
            />
            <div className="lightbox__meta">
              <p className="lightbox__meta-label">{lightbox.meta}</p>
              <p className="lightbox__meta-title">
                {isJa ? lightbox.title : lightbox.titleEn}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

/* ── Photolas Showcase (Standalone Feature) ─ */
function PhotolasShowcase({ lang }: { lang: Lang }) {
  const isJa = lang === 'ja'
  return (
    <section id="photolas" className="photolas-feature section-pad">
      <div className="container">
        <a
          href="https://photolas.org"
          target="_blank"
          rel="noopener noreferrer"
          className="photolas-box"
        >
          <div className="photolas-box__main">
            <p className="photolas-box__eyebrow">
              {isJa
                ? 'Founded & Curated Web Archive / 主宰ウェブアーカイブ'
                : 'Founded & Curated Web Archive'}
            </p>
            <div className="photolas-box__brand">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 43 38"
                fill="none"
                className="photolas-box__icon"
                aria-hidden="true"
              >
                <rect x="2.5" y="4.5" width="38" height="29" rx="5.5" stroke="#f4f4f0" strokeWidth="2.1" />
                <circle cx="21.5" cy="19" r="8.2" stroke="#d49a56" strokeWidth="1.75" />
                <ellipse cx="21.5" cy="19" rx="3.8" ry="8.2" stroke="#c8c8c0" strokeWidth="1.15" strokeOpacity="0.72" />
                <line x1="13.3" y1="19" x2="29.7" y2="19" stroke="#c8c8c0" strokeWidth="1.15" strokeOpacity="0.72" />
                <circle cx="21.5" cy="19" r="1.65" fill="#d49a56" />
              </svg>
              <h2 className="photolas-box__title">
                Photolas<span>.org</span>
              </h2>
            </div>
            <p className="photolas-box__lead">
              {isJa
                ? '世界の古典写真・手焼き暗室・大判写真文化をつなぐ地図と技法年表。'
                : 'A curated world atlas & historical process timeline for classical photography and wet darkrooms.'}
            </p>
            <p className="photolas-box__desc">
              {isJa
                ? '湿板写真・ダゲレオタイプ・プラチナプリント・独立系レンタル暗室・専門ギャラリーなど、いまこの手で実践し体験できる世界の拠点を独自にリサーチ・構造化して公開しています。'
                : 'Independently researched and maintained from Kyoto—mapping active historical process studios, independent wet darkrooms, specialist suppliers, and print galleries alongside a bilingual timeline of photographic processes.'}
            </p>
            <div className="photolas-box__actions">
              <span className="photolas-box__cta">
                {isJa ? 'Photolas を開く（photolas.org） ↗' : 'Explore photolas.org ↗'}
              </span>
            </div>
          </div>

          <div className="photolas-box__visual" aria-hidden="true">
            <div className="photolas-stats">
              <div className="photolas-stat">
                <span className="photolas-stat__num">25</span>
                <span className="photolas-stat__label">
                  {isJa ? 'カ国・地域' : 'Countries'}
                </span>
              </div>
              <div className="photolas-stat">
                <span className="photolas-stat__num">116</span>
                <span className="photolas-stat__label">
                  {isJa ? '厳選拠点' : 'Curated Spots'}
                </span>
              </div>
              <div className="photolas-stat">
                <span className="photolas-stat__num">24</span>
                <span className="photolas-stat__label">
                  {isJa ? '写真技法系統' : 'Process Families'}
                </span>
              </div>
            </div>
            <div className="photolas-tags">
              <span>Wet Plate</span>
              <span>Daguerreotype</span>
              <span>Platinum</span>
              <span>Silver Gelatin</span>
              <span>Large Format</span>
            </div>
            <p className="photolas-box__caption">
              Photo + Atlas — Launched Dec 2026 / Bilingual (JP &amp; EN)
            </p>
          </div>
        </a>
      </div>
    </section>
  )
}

/* ── CV & Archive (Current/Upcoming vs Minimal Past) ── */
function CvAndArchive({ lang }: { lang: Lang }) {
  const isJa = lang === 'ja'
  return (
    <section id="cv" className="cv-section section-pad">
      <div className="container">
        <div className="cv-header">
          <p className="section-label">
            {isJa ? 'Exhibitions & Archive / 展示・活動歴' : 'Exhibitions & Archive'}
          </p>
          <h2 style={{ fontSize: 'clamp(2rem,4vw,3.2rem)', fontWeight: 300 }}>
            Archive &amp;{' '}
            <em style={{ fontStyle: 'italic', color: 'var(--rust-red)' }}>Record</em>
          </h2>
        </div>

        {/* Current & Upcoming */}
        {CURRENT_CV.length > 0 && (
          <div className="cv-group">
            <p className="cv-group__label">
              {isJa ? 'Current & Upcoming / 開催中・今後の予定' : 'Current & Upcoming'}
            </p>
            <div className="cv-current-list">
              {CURRENT_CV.map(item => (
                <article className="cv-current-card" key={`${item.date}-${item.titleEn}`}>
                  <div className="cv-current-card__meta">
                    <span className="cv-status-pill">
                      {isJa ? item.statusJa : item.statusEn}
                    </span>
                    <span className="cv-current-card__date">{item.date}</span>
                    <span className="cv-current-card__cat">
                      {isJa ? item.categoryJa : item.categoryEn}
                    </span>
                  </div>
                  <h3 className="cv-current-card__title">
                    {item.href ? (
                      <a href={item.href} target="_blank" rel="noopener noreferrer">
                        {isJa ? item.titleJa : item.titleEn} ↗
                      </a>
                    ) : isJa ? (
                      item.titleJa
                    ) : (
                      item.titleEn
                    )}
                  </h3>
                  <p className="cv-current-card__venue">
                    {isJa ? item.venueJa : item.venueEn}
                  </p>
                  <p className="cv-current-card__detail">
                    {isJa ? item.detailJa : item.detailEn}
                  </p>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Past (Minimal 1-line index) */}
        <div className="cv-group">
          <p className="cv-group__label">{isJa ? 'Past / これまでの記録' : 'Past'}</p>
          <ul className="cv-past-list">
            {PAST_CV.map(item => (
              <li className="cv-past-row" key={`${item.date}-${item.textEn}`}>
                <span className="cv-past-row__date">{item.date}</span>
                <span className="cv-past-row__cat">
                  {isJa ? item.categoryJa : item.categoryEn}
                </span>
                <span className="cv-past-row__text">
                  {item.href ? (
                    <a href={item.href} target="_blank" rel="noopener noreferrer">
                      {isJa ? item.textJa : item.textEn} ↗
                    </a>
                  ) : isJa ? (
                    item.textJa
                  ) : (
                    item.textEn
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/* ── Offer & Commissions (3 Clear Windows) ─ */
function Offer({
  lang,
  onSelectInquiry,
}: {
  lang: Lang
  onSelectInquiry: (key: InquiryKey) => void
}) {
  const isJa = lang === 'ja'

  const handleInquiry = (key: InquiryKey) => {
    onSelectInquiry(key)
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="offer" className="services section-pad">
      <div className="container">
        <div className="section-header-inline">
          <div>
            <p className="section-label">
              {isJa ? 'Offer & Commissions / ご依頼・ご相談' : 'Offer & Commissions'}
            </p>
            <h2 style={{ fontSize: 'clamp(2rem,4vw,3.5rem)', fontWeight: 300 }}>
              Exhibitions, Workshops &amp;{' '}
              <em style={{ fontStyle: 'italic', color: 'var(--rust-red)' }}>Commissions</em>
            </h2>
          </div>
          <p className="section-header-inline__note">
            {isJa
              ? '展示・共創プロジェクト・ワークショップを中心に、湿板写真の制作と技術伴走をお受けしています。'
              : 'Available for exhibitions, artist collaborations, workshops, darkroom consulting, and bespoke wet-plate commissions.'}
          </p>
        </div>

        <div className="offer__grid">
          {OFFERS.map(item => (
            <article className="offer-card" key={item.num}>
              <div>
                <div className="service-card__num">{item.num}</div>
                <h3 className="service-card__title">{item.titleEn}</h3>
                {isJa && <p className="service-card__sub">{item.titleJa}</p>}
                <p className="service-card__desc">{isJa ? item.descJa : item.descEn}</p>
              </div>

              <div className="offer-card__footer">
                <div className="offer-guide">
                  <span className="offer-guide__label">
                    {isJa ? item.guideLabelJa : item.guideLabelEn}
                  </span>
                  <p className="offer-guide__value">
                    {isJa ? item.guideValueJa : item.guideValueEn}
                  </p>
                  {(isJa ? item.noteJa : item.noteEn) && (
                    <p className="offer-guide__note">
                      {isJa ? item.noteJa : item.noteEn}
                    </p>
                  )}
                </div>

                <div className="service-card__tags">
                  {item.tags.map(tag => (
                    <span className="service-tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  className="offer-cta-btn"
                  onClick={() => handleInquiry(item.inquiryKey)}
                >
                  {isJa ? 'この内容で相談する →' : 'Inquire About This →'}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── About (Philosophy-Centered Artist Bio) ─ */
function About({ lang }: { lang: Lang }) {
  const isJa = lang === 'ja'
  return (
    <section id="about" className="about section-pad">
      <div className="container">
        <div className="about__inner">
          <div className="about__portrait">
            <img
              src="/images/profile.jpg"
              alt="Yuuki Honda portrait"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              loading="lazy"
              decoding="async"
            />
            <div className="about__photo-credit">
              Photo by{' '}
              <a
                href="https://lightandplace.com/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'inherit', textDecoration: 'underline' }}
              >
                Takahiro Wada
              </a>
            </div>
          </div>

          <div className="about__text">
            <p className="section-label">{isJa ? 'About / プロフィール' : 'About'}</p>
            <img
              src="/logo.png"
              alt="蟹と狼.art"
              className="about__logo"
              style={{ width: '92px', marginBottom: '1rem' }}
            />
            <p className="about__title-line">Wet Plate Photographer — Ohara, Kyoto</p>
            <h2 className="about__name">
              {isJa ? (
                <>
                  本田 <em style={{ fontStyle: 'italic' }}>優生</em>
                </>
              ) : (
                <>
                  Yuuki <em style={{ fontStyle: 'italic' }}>Honda</em>
                </>
              )}
            </h2>

            {isJa ? (
              <>
                <p className="about__bio">
                  1983年生まれ。京都・大原の里山を拠点に活動する写真家。18年間の商業撮影の現場を経て、1851年に発明された古典技法「湿板写真（コロジオン法）」と向き合う。
                </p>
                <p className="about__bio">
                  モニター上で消費される画像ではなく、光と薬品がガラス板に定着する「物質としての写真」に宿る時間の重みと静かな気配を探求。作品制作や他分野の作家との共創、移動暗室の構築、古典写真アーカイブ『Photolas』の運営を手がける。
                </p>
              </>
            ) : (
              <>
                <p className="about__bio">
                  Born in 1983 and based in the mountain village of Ohara, Kyoto. After 18 years in commercial photography, Yuuki Honda turned his practice toward the 1851 wet plate collodion process.
                </p>
                <p className="about__bio">
                  Rather than images consumed on screens, his work explores photography as a tactile glass object—fixing light, silver, and quiet presence. Alongside exhibitions and artist collaborations, he curates the global classical photography directory Photolas and is building a mobile darkroom.
                </p>
              </>
            )}

            <div className="about__brand">
              <h3 className="about__brand-title">
                蟹と狼<span style={{ color: 'var(--rust-red)' }}>.art</span>{' '}
                <span className="about__brand-en">/ Kani to Okami</span>
              </h3>
              <p className="about__brand-desc">
                {isJa ? (
                  <>
                    清流の岩陰に息づく「蟹」は、確かに触れられる現実と物質の象徴。森から姿を消したニホンオオカミ（「狼」）は、もはや触れることのできない「不在の気配」。<br />
                    実在と不在のあわいを静かに往復しながら、失われゆく時間をガラスという器にすくい上げるアトリエの屋号。
                  </>
                ) : (
                  <>
                    The “Crab” represents tangible reality—a small living presence in mountain streams, mirrored in the physical chemistry of glass plates. The “Wolf” evokes the vanished Japanese wolf—an unseen absence still felt in the forest.<br />
                    Kani to Okami is an atelier moving quietly between presence and absence.
                  </>
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Contact ─────────────────────────────── */
const WEB3FORMS_ACCESS_KEY =
  import.meta.env.VITE_WEB3FORMS_KEY || '106bcd2a-b4ba-4e47-9ad0-7653bc0ae296'

function Contact({
  lang,
  selectedInquiry,
  setSelectedInquiry,
}: {
  lang: Lang
  selectedInquiry: InquiryKey
  setSelectedInquiry: (k: InquiryKey) => void
}) {
  const isJa = lang === 'ja'
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')
  const [copiedMail, setCopiedMail] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const formData = new FormData(form)

    if (formData.get('botcheck')) return

    const name = String(formData.get('name') || '').trim()
    const email = String(formData.get('email') || '').trim()
    const inquiryOption = INQUIRY_OPTIONS.find(o => o.key === selectedInquiry)
    const inquiryLabel = inquiryOption
      ? `${inquiryOption.ja} / ${inquiryOption.en}`
      : String(formData.get('inquiry_type') || '').trim()
    const message = String(formData.get('message') || '').trim()

    if (!name || !email || !inquiryLabel || !message) {
      setStatus('error')
      setErrorMsg(
        isJa
          ? 'すべての必須項目をご入力ください。'
          : 'Please complete all required fields.',
      )
      return
    }

    if (!WEB3FORMS_ACCESS_KEY) {
      setStatus('error')
      setErrorMsg(
        isJa
          ? '現在フォーム設定の更新中です。下記のメールアドレスまたはInstagram DMよりご連絡ください。'
          : 'Form is currently being updated. Please reach out via email or Instagram DM.',
      )
      return
    }

    setStatus('sending')
    setErrorMsg('')

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `【蟹と狼.art お問い合わせ】${inquiryLabel}（${name}様）`,
          from_name: '蟹と狼.art Contact Form',
          name,
          email,
          replyto: email,
          inquiry_type: inquiryLabel,
          message,
        }),
      })
      const data = await res.json()
      if (res.ok && data.success) {
        form.reset()
        setSelectedInquiry('')
        setStatus('sent')
      } else {
        setStatus('error')
        setErrorMsg(
          isJa
            ? '送信に失敗しました。時間をおいて再度お試しいただくか、メールにてご連絡ください。'
            : 'Submission failed. Please try again later or email directly.',
        )
      }
    } catch {
      setStatus('error')
      setErrorMsg(
        isJa
          ? '通信エラーが発生しました。ネットワーク接続をご確認のうえ再度お試しください。'
          : 'Network error. Please check your connection and try again.',
      )
    }
  }

  const copyEmail = () => {
    navigator.clipboard?.writeText('contact@yuuki-honda.com')
    setCopiedMail(true)
    setTimeout(() => setCopiedMail(false), 1800)
  }

  return (
    <section id="contact" className="contact section-pad">
      <div className="container">
        <div className="contact__inner">
          <div>
            <p className="section-label">{isJa ? 'Contact / お問い合わせ' : 'Contact'}</p>
            <h2 className="contact__heading">
              Let&apos;s work
              <br />
              <em style={{ fontStyle: 'italic', color: 'var(--rust-red)' }}>together.</em>
            </h2>
            <p className="contact__sub">
              {isJa
                ? '展示・コラボレーション・ワークショップ・暗室サポート・撮影のご相談など、お気軽にご連絡ください。2〜3営業日以内にご返信いたします。'
                : 'For exhibitions, collaborations, workshops, darkroom support, or commissions, please get in touch. Replies usually take 2–3 business days.'}
            </p>
            <div className="contact__sns-note">
              <p>
                {isJa
                  ? '最新情報や撮影会のご案内は Instagram / Note にて発信しています。'
                  : 'Follow studio updates and exhibition announcements on Instagram & Note.'}
              </p>
              <p style={{ marginTop: '0.65rem' }}>
                Direct Mail:{' '}
                <button
                  type="button"
                  onClick={copyEmail}
                  className="contact__mail-btn"
                >
                  contact@yuuki-honda.com{' '}
                  {copiedMail
                    ? isJa
                      ? '（コピーしました ✓）'
                      : '(Copied ✓)'
                    : isJa
                      ? '（クリックでコピー）'
                      : '(Click to copy)'}
                </button>
              </p>
            </div>
          </div>

          <div>
            {status === 'sent' ? (
              <div className="sent-box">
                <p>Thank you.</p>
                <p>
                  {isJa ? (
                    <>
                      メッセージを受け取りました。<br />
                      内容を確認の上、2〜3営業日以内にご返信いたします。
                    </>
                  ) : (
                    <>
                      Your message has been received.<br />
                      I will reply within 2–3 business days.
                    </>
                  )}
                </p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="sent-box__back"
                >
                  {isJa ? 'フォームに戻る' : 'Back to Form'}
                </button>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit}>
                <input
                  type="checkbox"
                  name="botcheck"
                  tabIndex={-1}
                  autoComplete="off"
                  style={{ display: 'none' }}
                />
                <div className="form-field">
                  <label htmlFor="f-name">{isJa ? 'お名前 / Name' : 'Name'}</label>
                  <input
                    id="f-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder={isJa ? '山田 太郎 / Taro Yamada' : 'Your Name'}
                    required
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="f-email">{isJa ? 'メールアドレス / Email' : 'Email'}</label>
                  <input
                    id="f-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="your@email.com"
                    required
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="f-type">
                    {isJa ? 'お問い合わせ種別 / Inquiry Type' : 'Inquiry Type'}
                  </label>
                  <select
                    id="f-type"
                    name="inquiry_type"
                    required
                    value={selectedInquiry}
                    onChange={e => setSelectedInquiry(e.target.value as InquiryKey)}
                  >
                    <option value="" disabled>
                      {isJa ? '選択してください' : 'Please select'}
                    </option>
                    {INQUIRY_OPTIONS.map(opt => (
                      <option key={opt.key} value={opt.key}>
                        {isJa ? opt.ja : opt.en}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-field">
                  <label htmlFor="f-msg">{isJa ? 'メッセージ / Message' : 'Message'}</label>
                  <textarea
                    id="f-msg"
                    name="message"
                    rows={5}
                    placeholder={
                      isJa
                        ? '企画の概要、ご希望の時期や場所、ご質問などをご記入ください。'
                        : 'Tell me about your exhibition, workshop, collaboration, or project idea.'
                    }
                    required
                  />
                </div>

                {status === 'error' && errorMsg && (
                  <p role="alert" style={{ fontSize: '0.8rem', color: 'var(--rust-red)', lineHeight: 1.6 }}>
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  className="btn-submit"
                  disabled={status === 'sending'}
                  style={status === 'sending' ? { opacity: 0.6, cursor: 'wait' } : undefined}
                >
                  {status === 'sending'
                    ? isJa
                      ? '送信中...'
                      : 'Sending...'
                    : isJa
                      ? 'メッセージを送信 →'
                      : 'Send Message →'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Footer ──────────────────────────────── */
function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <a href="#top" className="footer__logo">
          <img src="/logo.png" alt="" aria-hidden="true" style={{ height: '36px' }} />
          <span className="footer__logo-text">
            蟹と狼<span>.art</span>
          </span>
        </a>
        <p className="footer__copy">© 2026 Yuuki Honda / Kani to Okami. All rights reserved.</p>
        <nav className="footer__social" aria-label="Links">
          <a href="https://photolas.org" target="_blank" rel="noopener noreferrer">
            Photolas
          </a>
          <a href="https://note.com/lucky_stork4592" target="_blank" rel="noopener noreferrer">
            Note
          </a>
          <a
            href="https://www.instagram.com/honda_yuuki_photo/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>
          <a href="https://x.com/honyu1983" target="_blank" rel="noopener noreferrer">
            X
          </a>
          <a href="mailto:contact@yuuki-honda.com">Mail</a>
        </nav>
      </div>
    </footer>
  )
}

/* ── App ─────────────────────────────────── */
export default function App() {
  const { theme, toggle: toggleTheme } = useTheme()
  const { lang, toggle: toggleLang } = useLang()
  const [selectedInquiry, setSelectedInquiry] = useState<InquiryKey>('')

  return (
    <>
      <Nav
        theme={theme}
        toggleTheme={toggleTheme}
        lang={lang}
        toggleLang={toggleLang}
      />
      <main>
        <Hero />
        <Projects lang={lang} />
        <Works lang={lang} />
        <PhotolasShowcase lang={lang} />
        <CvAndArchive lang={lang} />
        <Offer lang={lang} onSelectInquiry={setSelectedInquiry} />
        <About lang={lang} />
        <Contact
          lang={lang}
          selectedInquiry={selectedInquiry}
          setSelectedInquiry={setSelectedInquiry}
        />
      </main>
      <Footer />
    </>
  )
}

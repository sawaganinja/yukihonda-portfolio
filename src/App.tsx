import { useEffect, useState } from 'react'
import './index.css'

/* ── Types ───────────────────────────────── */
type Filter = 'all' | 'wet-plate' | 'portrait' | 'film-digital'

interface WorkItem {
  id: number
  title: string
  category: Filter
  bg?: string      // placeholder gradient
  src?: string     // actual image path
  height: string   // aspect simulation
  labelEn: string
}

/* ── Works data ── */
const WORKS: WorkItem[] = [
  { id:104, title:'Seated Portrait', category:'portrait', src:'/images/works/portrait-tatami-185.jpg', height:'420px', labelEn:'185×185mm Wet Plate (2026)' },
  { id:105, title:'Glass Jar Study', category:'wet-plate', src:'/images/works/plum-jar-92.jpg', height:'380px', labelEn:'92×92mm Wet Plate (2026)' },
  { id:101, title:'まどにうつす', category:'wet-plate', src:'/images/works/ohara-landscape.jpg', height:'380px', labelEn:'8×10 Wet Plate (2022)' },
  { id:102, title:'Boy on Tatami', category:'portrait', src:'/images/works/boy-portrait.jpg', height:'420px', labelEn:'140×140mm Wet Plate (2026)' },
  { id:103, title:'Skateboard', category:'wet-plate', src:'/images/works/skateboard.jpg', height:'380px', labelEn:'140×140mm Wet Plate (2026)' },
  { id:2, title:'Portrait of an Artist', category:'wet-plate', src:'/images/works/work4.jpg', height:'420px', labelEn:'Wet Plate' },
  { id:3, title:'Spring by the Canal', category:'film-digital', src:'/images/works/work13.jpg', height:'400px', labelEn:'Film' },
  { id:4, title:'Kyoto Street', category:'wet-plate', src:'/images/works/work1.jpg', height:'380px', labelEn:'8×10 Wet Plate (2025)' },
  { id:201, title:'Family Record', category:'film-digital', src:'/images/works/family-silhouette.jpg', height:'360px', labelEn:'Film' },
  { id:5, title:'Boy in a Field', category:'portrait', src:'/images/works/work11.jpg', height:'380px', labelEn:'Digital' },
  { id:202, title:'Family Record', category:'film-digital', src:'/images/works/family-onbu.jpg', height:'380px', labelEn:'Film' },
  { id:11, title:'Portrait of a Boy', category:'portrait', src:'/images/works/work6.jpg', height:'400px', labelEn:'8×10 Wet Plate (2025)' },
  { id:8, title:'Canal and Bridge', category:'wet-plate', src:'/images/works/work7.jpg', height:'360px', labelEn:'8×10 Wet Plate (2025)' },
  { id:203, title:'Family Record', category:'film-digital', src:'/images/works/family-baby.jpg', height:'380px', labelEn:'Film / Digital' },
  { id:106, title:'Portrait', category:'portrait', src:'/images/works/portrait-92.jpg', height:'420px', labelEn:'92×92mm Wet Plate (2026)' },
  { id:107, title:'Winter Tree', category:'wet-plate', src:'/images/works/winter-tree.jpg', height:'420px', labelEn:'8×10 Wet Plate (2025)' },

  { id:13, title:'Workspace', category:'wet-plate', src:'/images/works/work8.jpg', height:'380px', labelEn:'8×10 Wet Plate (2025)' },
  { id:204, title:'Family Record', category:'film-digital', src:'/images/works/family-water.jpg', height:'380px', labelEn:'Film' },
  { id:14, title:'Portrait of a Girl', category:'wet-plate', src:'/images/works/work9.jpg', height:'420px', labelEn:'8×10 Wet Plate (2025)' },
  { id:205, title:'Family Record', category:'film-digital', src:'/images/works/family-look.jpg', height:'380px', labelEn:'Film' },
  { id:15, title:'Village Road', category:'wet-plate', src:'/images/works/work10.jpg', height:'380px', labelEn:'8×10 Wet Plate (2025)' },
  { id:206, title:'Family Record', category:'film-digital', src:'/images/works/family-picnic.jpg', height:'460px', labelEn:'Film' },
]

// const FILTERS: { key: Filter; label: string }[] = [
//   { key: 'all',          label: 'All Works' },
//   { key: 'wet-plate',    label: 'Wet Plate' },
//   { key: 'portrait',     label: 'Portrait' },
//   { key: 'film-digital', label: 'Film / Digital' },
// ]

/* ── Theme hook ──────────────────────────── */
function useTheme() {
  const [theme, setTheme] = useState<'dark'|'light'>('light')
  useEffect(() => { document.documentElement.setAttribute('data-theme', theme) }, [theme])
  const toggle = () => setTheme(t => t === 'dark' ? 'light' : 'dark')
  return { theme, toggle }
}

/* ── Nav ─────────────────────────────────── */
function Nav({ theme, toggleTheme }: { theme: string; toggleTheme: () => void }) {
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
            <span className="nav__logo-text">蟹と狼<span>.art</span></span>
          </a>
          <div className="nav__right">
            <div className="nav__links">
              <a href="#services">Services</a>
              <a href="#projects">Projects</a>
              <a href="#works">Works</a>
              <a href="#about">About</a>
              <a href="https://photolas.org" target="_blank" rel="noopener noreferrer">Photolas ↗</a>
              <a href="#contact" className="nav__contact-btn">Contact</a>
            </div>
            <button className="theme-toggle" onClick={toggleTheme} aria-label="テーマ切替">
              {theme === 'dark' ? '☀' : '☽'}
            </button>
            <button className="nav__hamburger" aria-label="メニュー" aria-expanded={open}
              onClick={() => setOpen(v => !v)}>
              <span style={open ? { transform:'rotate(45deg) translate(4px,4px)' } : {}} />
              <span style={open ? { opacity:0 } : {}} />
              <span style={open ? { transform:'rotate(-45deg) translate(4px,-4px)' } : {}} />
            </button>
          </div>
        </div>
      </nav>
      <div className={`nav__mobile${open ? ' open' : ''}`}>
        <a href="#services"  onClick={close}>Services</a>
        <a href="#projects"  onClick={close}>Projects</a>
        <a href="#works"     onClick={close}>Works</a>
        <a href="#about"     onClick={close}>About</a>
        <a href="https://photolas.org" target="_blank" rel="noopener noreferrer" onClick={close}>Photolas ↗</a>
        <a href="#contact"   onClick={close}>Contact</a>
        <button className="theme-toggle" onClick={() => { toggleTheme(); close() }}>
          {theme === 'dark' ? '☀ Light' : '☽ Dark'}
        </button>
      </div>
    </>
  )
}

/* ── Hero ────────────────────────────────── */
function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__bg-img" />
      <div className="hero__overlay" />
      <div className="hero__grid" />
      <div className="hero__content">
        <p className="hero__eyebrow">KANI TO OKAMI — KYOTO</p>
        <h1 className="hero__title">蟹と狼</h1>
        <p className="hero__subtitle">Yuuki Honda — Photographer / 寫眞家 本田優生</p>
      </div>
      <div className="hero__scroll" aria-hidden="true">Scroll</div>
    </section>
  )
}

/* ── Photolas Strip (Operated Web Archive) ─ */
function PhotolasStrip() {
  return (
    <section aria-label="運営Webサイト Photolas" className="photolas-strip">
      <div className="container">
        <a
          href="https://photolas.org"
          target="_blank"
          rel="noopener noreferrer"
          className="photolas-strip__card"
        >
          <div>
            <p className="photolas-strip__label">Operated Web Archive / 運営サイト</p>
            <div className="photolas-strip__heading">
              <span className="photolas-strip__title">Photolas</span>
              <span className="photolas-strip__desc">
                世界の古典写真・手焼き暗室のスポット地図と写真技法年表
              </span>
            </div>
          </div>
          <span className="photolas-strip__cta">photolas.org ↗</span>
        </a>
      </div>
    </section>
  )
}

/* ── Services ────────────────────────────── */
function Services({ onViewWork }: { onViewWork: (f: Filter) => void }) {
  const goto = (f: Filter) => {
    onViewWork(f)
    setTimeout(() => {
      document.getElementById('works')?.scrollIntoView({ behavior: 'smooth' })
    }, 50)
  }

  return (
    <section id="services" className="services section-pad">
      <div className="container">
        <p className="section-label">
          Services / 撮影依頼 <span style={{ fontSize: '0.7rem', opacity: 0.65, fontWeight: 'normal', letterSpacing: '0.04em' }}>（※表記価格はすべて税込）</span>
        </p>
        <h2 style={{ fontSize:'clamp(2rem,4vw,3.5rem)', fontWeight:300 }}>
          Portraits through<br />
          <em style={{ fontStyle:'italic', color:'var(--rust-red)' }}>chemistry &amp; light</em>
        </h2>

        <div className="services__grid">
          {/* Wide: Executive Portrait */}
          <div className="service-card service-card--wide">
            <div>
              <div className="service-card__num">01</div>
              <h3 className="service-card__title">Executive Portrait</h3>
              <p className="service-card__sub">起業家・経営者向けポートレート</p>
              <p className="service-card__desc">
                デジタル・湿板を問わず、事前の深い対話（ディレクション）を通じて対象者の「哲学・生き様」を引き出す高単価なポートレート撮影。
              </p>
              <div className="service-card__tags">
                <span className="service-tag">Executive</span>
                <span className="service-tag">Direction</span>
                <span className="service-tag">Wet-plate / Digital</span>
              </div>
              <button className="view-work-link" onClick={() => goto('portrait')}>
                View Portrait Work →
              </button>
            </div>
            <div className="service-card__right">
              <div className="menu-box">
                <p className="menu-box__label">Executive メニュー</p>
                {[
                  { name:'Standard Session', note:'デジタルデータ納品', price:'¥77,000〜' },
                  { name:'Wet Plate Session', note:'湿板写真による一点制作', price:'¥99,000〜' },
                  { name:'Pixelplate', note:'デジタル＆アナログのハイブリッド', badge:true, price:'¥55,000〜' },
                ].map(item => (
                  <div className="menu-row" key={item.name}>
                    <div>
                      <p className="menu-row__name">
                        {item.name}
                        {item.badge && <span className="badge-new">NEW</span>}
                      </p>
                      <p className="menu-row__note">{item.note}</p>
                    </div>
                    <p className="menu-row__price">{item.price}</p>
                  </div>
                ))}
                <p className="menu-note">
                  ※ 日程、料金の詳細などはフォームよりご連絡ください。<br />
                  撮影会・出張等も承ります。
                </p>
              </div>
            </div>
          </div>

          {/* Premium Anniversary */}
          <div className="service-card">
            <div className="service-card__num">02</div>
            <h3 className="service-card__title">Premium Anniversary</h3>
            <p className="service-card__sub" style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>家族・記念ロケーション撮影</span>
              <span style={{ color: 'var(--rust-red)' }}>¥66,000〜</span>
            </p>
            <p className="service-card__desc">
              ご希望のロケーション（お寺や神社など）での記念撮影。（七五三、成人式、ウェディングなど）<br />
              デジタルまたは湿板写真で撮影。
            </p>

            {/* Plan specs */}
            <div className="plan-specs">
              <div className="plan-specs__item">
                <span className="plan-specs__dot" />
                <span className="plan-specs__label">撮影時間</span>
                <span className="plan-specs__val">1.5時間まで（長時間の場合は追加あり）</span>
              </div>
              <div className="plan-specs__item" style={{ alignItems: 'flex-start' }}>
                <span className="plan-specs__dot" style={{ marginTop: '0.45rem' }} />
                <span className="plan-specs__label">納品内容</span>
                <div className="plan-specs__val" style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                  <span style={{ fontSize: '0.7rem', color: 'var(--rust-red)', letterSpacing: '0.05em' }}>※デジタル または 湿板写真のいずれか選択</span>
                  <span>・デジタル：厳選データ50カット以上お渡し</span>
                  <span>・湿板写真：1カット（92.5×92.5mm）</span>
                </div>
              </div>
            </div>

            {/* Travel fee box */}
            <div className="travel-fee-box">
              <p className="travel-fee-box__title">出張交通費（往復・高速代込）</p>
              <div className="travel-fee-box__row">
                <span>京都市内</span>
                <span className="travel-fee-box__price travel-fee-box__price--free">無料</span>
              </div>
              <div className="travel-fee-box__row">
                <span>京都市外</span>
                <span className="travel-fee-box__price">¥5,500〜¥8,800</span>
              </div>
              <div className="travel-fee-box__row">
                <span>大阪府・滋賀県</span>
                <span className="travel-fee-box__price">¥5,500</span>
              </div>
              <div className="travel-fee-box__row">
                <span>兵庫県・奈良県</span>
                <span className="travel-fee-box__price">¥8,800</span>
              </div>
              <p className="travel-fee-box__note">
                ※ 上記価格はあくまで目安です。その他の地域は要相談。有料駐車場を利用する場合は実費別途となります。
              </p>
            </div>

            <div className="service-card__tags">
              <span className="service-tag">Family / Anniversary</span>
              <span className="service-tag">Location</span>
            </div>
            <button className="view-work-link" onClick={() => goto('all')}>
              View Work →
            </button>
          </div>

          {/* Events → SNS */}
          <div className="service-card" style={{ display:'flex', flexDirection:'column', justifyContent:'center' }}>
            <div className="service-card__num">03</div>
            <h3 className="service-card__title" style={{ marginBottom: '0.2rem' }}>Special Event</h3>
            <p className="service-card__sub" style={{ color: 'var(--rust-red)', marginBottom: '1.5rem' }}>撮影会・ポップアップ</p>
            <p className="service-card__desc" style={{ marginBottom:'1.5rem' }}>
              不定期開催の撮影会・ポップアップイベントの情報は Instagram にてご案内します。
            </p>
            <a href="https://www.instagram.com/honda_yuuki_photo/" target="_blank" rel="noopener noreferrer"
              style={{
                display:'inline-block', fontSize:'.7rem', letterSpacing:'.12em',
                textTransform:'uppercase', border:'1px solid var(--border-hov)',
                padding:'.5rem 1.1rem', borderRadius:'2px', color:'var(--text-dim)', transition:'color .2s,border-color .2s',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color='var(--text)'; (e.currentTarget as HTMLAnchorElement).style.borderColor='var(--rust-red)' }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color='var(--text-dim)'; (e.currentTarget as HTMLAnchorElement).style.borderColor='var(--border-hov)' }}
            >Follow on Instagram →</a>
          </div>

          {/* Wet Plate Support */}
          <div className="service-card service-card--wide">
            <div>
              <div className="service-card__num">04</div>
              <h3 className="service-card__title">Wet Plate Support</h3>
              <p className="service-card__sub">湿板写真の導入・制作コンサルティング</p>
              <p className="service-card__desc">
                国内外の写真家、アーティスト、研究機関向けに、湿板写真を用いたプロジェクトの立ち上げをトータルで伴走・サポートします。撮影や調合の技術指導、独自の表現を追求するための暗室設計や機材選定のアドバイスなど、それぞれのビジョンに合わせた安全な運用をサポートします。<br /><br />
                写真館の新たなメニューとして湿板写真の導入を検討されている方も、お気軽にお問い合わせください。
              </p>
              <div className="service-card__tags">
                <span className="service-tag">B2B</span>
                <span className="service-tag">Support</span>
              </div>
            </div>
            <div className="service-card__right">
              <div className="menu-box">
                <p className="menu-box__label">サポート メニュー</p>
                {[
                  { name:'初回オンラインセッション', note:'初回1時間の相談を含むセッションを行います。お問い合わせはメールでご連絡ください。', price:'¥5,500' },
                  { name:'プロジェクトサポート', note:'要相談', price:'初回オンラインセッション後にお見積もり' },
                ].map(item => (
                  <div className="menu-row" key={item.name}>
                    <div>
                      <p className="menu-row__name">{item.name}</p>
                      <p className="menu-row__note">{item.note}</p>
                    </div>
                    <p className="menu-row__price">{item.price}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Works ───────────────────────────────── */
function Works({ activeFilter }: {
  activeFilter: Filter
  setActiveFilter?: (f: Filter) => void
}) {
  const [lightbox, setLightbox] = useState<WorkItem | null>(null)
  const [showAll, setShowAll] = useState(false)

  // Close lightbox on ESC
  useEffect(() => {
    const fn = (e: KeyboardEvent) => { if (e.key === 'Escape') setLightbox(null) }
    window.addEventListener('keydown', fn)
    return () => window.removeEventListener('keydown', fn)
  }, [])

  const filtered = activeFilter === 'all'
    ? WORKS
    : WORKS.filter(w => w.category === activeFilter)

  const INITIAL_COUNT = 6
  const displayedWorks = showAll ? filtered : filtered.slice(0, INITIAL_COUNT)

  return (
    <section id="works" className="works section-pad">
      <div className="container">
        <p className="section-label">Works / 作品</p>
        <h2 style={{ fontSize:'clamp(2rem,4vw,3.5rem)', fontWeight:300, marginBottom:'2.5rem' }}>
          Personal Works
        </h2>

        {/* Grid */}
        {filtered.length === 0 ? (
          <p className="works__empty">このカテゴリーの作品は近日公開予定です。</p>
        ) : (
          <>
            <div className="works__grid">
              {displayedWorks.map(work => (
                <div className="works__item" key={work.id} onClick={() => setLightbox(work)}
                  role="button" tabIndex={0} aria-label={work.title}
                  onKeyDown={e => e.key === 'Enter' && setLightbox(work)}>
                  <div className="works__item-inner">
                    {/* Placeholder div — replace with <img src={work.src} /> when ready */}
                    <div
                      className="works__item-img"
                      style={{ background: work.src ? `url(${work.src}) center/cover no-repeat` : work.bg, height: work.height }}
                    />
                  </div>
                  <div className="works__item-overlay">
                    <p className="works__item-label">{work.labelEn}</p>
                    <p className="works__item-title">{work.title}</p>
                  </div>
                </div>
              ))}
            </div>

            {filtered.length > INITIAL_COUNT && (
              <div style={{ textAlign: 'center', marginTop: '3rem' }}>
                <button
                  type="button"
                  onClick={() => setShowAll(v => !v)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    background: 'transparent',
                    border: '1px solid var(--border-hov)',
                    color: 'var(--text)',
                    padding: '0.85rem 2.2rem',
                    borderRadius: '2px',
                    fontSize: '0.75rem',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = 'var(--rust-red)'
                    e.currentTarget.style.color = 'var(--rust-red)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'var(--border-hov)'
                    e.currentTarget.style.color = 'var(--text)'
                  }}
                >
                  {showAll ? 'Show Less ↑' : `View More Works (+${filtered.length - INITIAL_COUNT}) ↓`}
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(null)} role="dialog" aria-modal="true">
          <div className="lightbox__inner" onClick={e => e.stopPropagation()}>
            <button className="lightbox__close" onClick={() => setLightbox(null)}>
              Close ✕
            </button>
            {lightbox.src ? (
              <img src={lightbox.src} alt={lightbox.title} style={{ width: '100%', height: '60vh', objectFit: 'contain', borderRadius: '2px', display: 'block', margin: '0 auto' }} />
            ) : (
              <div className="lightbox__ph"
                style={{ background: lightbox.bg, height: '60vh', borderRadius:'2px' }}>
                <span style={{ opacity:.15, fontFamily:'var(--font-serif)', fontSize:'1.2rem' }}>
                  {lightbox.title}
                </span>
              </div>
            )}
            <div className="lightbox__meta">
              <p className="lightbox__meta-label">{lightbox.labelEn}</p>
              <p className="lightbox__meta-title">{lightbox.title}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

/* ── Projects ────────────────────────────── */
function ProjectCard({ num, label, title, desc, cls, comingSoon, imgSrc, href, bgSize, bgPosition, featured }: {
  num:string; label:string; title:string; desc:string; cls?:string; comingSoon?:boolean; imgSrc?:string; href?:string; bgSize?:string; bgPosition?:string; featured?:boolean
}) {
  const CardWrapper = href ? 'a' : 'article';
  const linkProps = href ? { href, target: '_blank', rel: 'noopener noreferrer' } : {};

  if (featured && imgSrc) {
    return (
      <CardWrapper className="project-card project-card--featured is-link" {...linkProps}>
        <div className="project-card--featured-inner">
          <div className="project-card--featured-visual">
            <img src={imgSrc} alt={title} className="project-card--featured-img" />
          </div>
          <div className="project-card--featured-content">
            <span className="project-card--featured-num">{num}</span>
            <p className="project-card__label">{label}</p>
            <h3 className="project-card__title" style={{ fontSize: 'clamp(1.4rem, 2.4vw, 2rem)' }}>{title}</h3>
            <p className="project-card__desc" style={{ maxWidth: '42ch', fontSize: '0.82rem', lineHeight: 1.8 }}>{desc}</p>
            <span className="project-card--featured-btn">Read Statement →</span>
          </div>
        </div>
      </CardWrapper>
    )
  }

  return (
    <CardWrapper className={`project-card ${featured ? 'project-card--featured ' : ''}${href ? 'is-link' : ''}`} {...linkProps}>
      <div className={`project-card__img ${cls || ''}`} style={imgSrc ? {
        backgroundImage: `url(${imgSrc})`,
        backgroundSize: bgSize || 'cover',
        backgroundPosition: bgPosition || 'center',
        backgroundRepeat: 'no-repeat'
      } : {}}>
        {!imgSrc && (
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none"
            style={{ position:'absolute',top:'50%',left:'50%',transform:'translate(-50%,-50%)',opacity:.07 }}>
            <circle cx="24" cy="24" r="23" stroke="currentColor" strokeWidth="1"/>
            <circle cx="16" cy="24" r="10" stroke="currentColor" strokeWidth="1"/>
            <circle cx="32" cy="24" r="10" stroke="currentColor" strokeWidth="1"/>
          </svg>
        )}
      </div>
      <div className="project-card__overlay">
        <p className="project-card__label">{label}</p>
        <h3 className="project-card__title">{title}</h3>
        <p className="project-card__desc">{desc}</p>
      </div>
      {comingSoon && (
        <div style={{ position:'absolute', inset:0, background:'rgba(22, 22, 20, 0.4)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:10, backdropFilter:'blur(3px)' }}>
          <span style={{ color:'#fff', border:'1px solid rgba(255,255,255,0.3)', padding:'0.75rem 2rem', letterSpacing:'0.25em', textTransform:'uppercase', fontSize:'0.85rem', fontWeight:400, backgroundColor:'rgba(160, 60, 51, 0.85)' }}>Coming Soon</span>
        </div>
      )}
      <span style={{ position:'absolute',top:'1.2rem',left:'1.2rem',fontSize:'.6rem',color:'rgba(240,237,232,.15)',letterSpacing:'.1em' }}>{num}</span>
    </CardWrapper>
  )
}

function Projects() {
  return (
    <section id="projects" className="projects section-pad">
      <div className="container">
        <div className="projects__header">
          <div>
            <p className="section-label">Projects / 制作・研究</p>
            <h2 style={{ fontSize:'clamp(2rem,4vw,3.5rem)', fontWeight:300 }}>Ongoing Work</h2>
          </div>
          <p>アート・プロダクト——<br />現在進行中のプロジェクト群。</p>
        </div>
        <div className="projects__grid">
          <ProjectCard num="P.01" label="Artwork / アートワーク" title="記憶の解像"
            desc="表面の細部を削ぎ落とすことで、対象の本質が立ち現れる。網戸越しのピントの反転と透明なガラス原板を通じて、脳内の記憶像と認識の構造を問いかける表現の核。（2026年〜）"
            featured={true}
            imgSrc="/images/projects/kioku-no-kaizo.jpg"
            href="https://note.com/lucky_stork4592/n/n527430619d13" />
          <ProjectCard num="P.02" label="Series / シリーズ" title="The Wolf Series"
            desc="「狼」の不在と気配を追いかけるアートワーク。見えざる物語と深い沈黙を写し出すコア作品群。（2023年〜）" imgSrc="/images/wolf/wolf2.jpg" />
          <ProjectCard num="P.03" label="Collaboration / 制作サポート" title="Kiana Bates × Tintype"
            desc="アメリカの写真家・Kiana Bates氏による、真夏の大阪での8×10大判ティンタイプ（湿板写真）制作プロジェクト。京都アトリエでの処方設計・技術サポートおよび現場協働。（2026年）"
            imgSrc="/images/projects/kiana-tintype.jpg"
            href="https://note.com/lucky_stork4592/n/nda33b05138bf" />
          <ProjectCard num="P.04" label="Collaboration / 共同制作" title="小枝繁昭 × 湿板写真"
            desc="現代美術作家・小枝繁昭氏のポートレートシリーズの一部を湿板写真でご一緒します。表現者同士の対話を通じ、対象の圧倒的な「気配」を湿板写真としてガラスに共同で定着させる試みです。（2026年〜）"
            imgSrc="/images/projects/koeda-collab.jpg"
            href="https://note.com/lucky_stork4592/n/nfb906fb56d7f" />
          <ProjectCard num="P.05" label="Collaboration / 共同制作・特注" title="現代浮世絵 × 湿板写真"
            desc="現代浮世絵師 水縹憂柊（みなはだ ゆうしゅう）こと空次氏との共創プロジェクト。『硝子浮世絵三枚絵』および湿板ポートレートを西福寺にて展示。デジタルの光を1851年の古典技法でガラス板へと定着させる特注制作も承ります。（2026年〜）"
            imgSrc="/images/projects/kuji-collab.jpg"
            href="https://note.com/lucky_stork4592/n/na8e1086d7be7" />
          <ProjectCard num="P.06" label="Archive / アーカイブ" title="まどにうつす"
            desc="取り壊しが決まった地元の古い公民館。かつてそこにあった日常の記憶を、建物の窓ガラスそのものへ湿板写真として定着させ、物質として後世に残すドキュメンタリー・プロジェクト。（2022年）" imgSrc="/images/projects/madoniutsusu.jpg" href="https://note.com/lucky_stork4592/n/ne09e975f4dfd" />
          <ProjectCard num="P.07" label="Product / プロダクト" title="Pixelplate" cls="img-ph-1"
            desc="正方形の湿板写真。起業家・経営者のアイデンティティをガラスと金属に焼き付ける、唯一無二のハイエンド商材。" comingSoon />
        </div>
      </div>
    </section>
  )
}

/* ── About ───────────────────────────────── */
function About() {
  return (
    <section id="about" className="about section-pad">
      <div className="container">
        <div className="about__inner">
          <div className="about__portrait" style={{ position: 'relative' }}>
            <img src="/images/profile.jpg" alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', bottom: '8px', right: '12px', fontSize: '0.65rem', color: 'rgba(255,255,255,0.7)', textShadow: '0 1px 2px rgba(0,0,0,0.8)' }}>
              Photo by <a href="https://lightandplace.com/" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'underline' }}>Takahiro Wada</a>
            </div>
          </div>
          <div className="about__text">
            <p className="section-label">About / プロフィール</p>
            <img src="/logo.png" alt="蟹と狼.art" className="about__logo" style={{ width: '100px', marginBottom: '1rem' }} />
            <p className="about__title-line" style={{ marginBottom: '.5rem', color: 'var(--rust-red)', letterSpacing: '.1em', fontSize: '.9rem' }}>寫眞家 / Photographer</p>
            <h2 className="about__name">本田 <em style={{ fontStyle:'italic' }}>優生</em></h2>
            <p className="about__bio">
              京都大原を拠点に活動する写真家。デジタル、フィルム、湿板写真を中心に、人・物・記憶の記録を探求する。
              アナログ化学写真の不確かさと、そこに宿る時間の質感に魅力を感じている一方で、ハイテクにも興味があり、ハイブリッドな表現を探求している。
            </p>
            <p className="about__bio">
              経営者・アーティスト向けのポートレート撮影からファミリーフォト、独自のアート作品制作まで、
              写真の可能性を多角的に展開中。
            </p>
            <div className="about__brand">
              <h3 className="about__brand-title">蟹と狼<span style={{ color:'var(--rust-red)' }}>.art</span></h3>
              <p className="about__brand-desc">
                写真家・本田優生が主宰するアトリエの屋号。<br />
                「蟹」は日常の温かみや確かな存在、そこにあるものを発見し記録する喜びを。「狼」はすでに失われた気配や、写真が一枚も残っていないミステリーへの眼差しを意味する。<br />
                身近な記憶を刻むポートレートから、見えざる「不在」を写し出すアートワークまで、二つの視点を交差させながら独自の表現を生み出す場。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Contact ─────────────────────────────── */
const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || '106bcd2a-b4ba-4e47-9ad0-7653bc0ae296'

function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')
  const [copiedMail, setCopiedMail] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const formData = new FormData(form)

    // Honeypot check
    if (formData.get('botcheck')) return

    const name = String(formData.get('name') || '').trim()
    const email = String(formData.get('email') || '').trim()
    const inquiryType = String(formData.get('inquiry_type') || '').trim()
    const message = String(formData.get('message') || '').trim()

    if (!name || !email || !inquiryType || !message) {
      setStatus('error')
      setErrorMsg('すべての必須項目をご入力ください。')
      return
    }

    if (!WEB3FORMS_ACCESS_KEY) {
      setStatus('error')
      setErrorMsg('現在フォーム設定の更新中です。お手数ですが下記のメールアドレスまたはInstagram DMよりご連絡ください。')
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
          subject: `【蟹と狼.art お問い合わせ】${inquiryType}（${name}様）`,
          from_name: '蟹と狼.art Contact Form',
          name,
          email,
          replyto: email,
          inquiry_type: inquiryType,
          message,
        }),
      })
      const data = await res.json()
      if (res.ok && data.success) {
        form.reset()
        setStatus('sent')
      } else {
        setStatus('error')
        setErrorMsg('送信に失敗しました。時間をおいて再度お試しいただくか、メールにてご連絡ください。')
      }
    } catch {
      setStatus('error')
      setErrorMsg('通信エラーが発生しました。ネットワーク接続をご確認のうえ再度お試しください。')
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
            <p className="section-label">Contact / お問い合わせ</p>
            <h2 className="contact__heading">
              Let's work<br /><em style={{ fontStyle:'italic', color:'var(--rust-red)' }}>together.</em>
            </h2>
            <p className="contact__sub">
              撮影依頼・プロジェクトのご相談など、お気軽にご連絡ください。
              内容を確認の上、2〜3営業日以内にご返信いたします。
            </p>
            <div className="contact__sns-note">
              <p>撮影会・ポップアップの最新情報は各SNSにてご案内しています。</p>
              <p style={{ marginTop: '0.65rem' }}>
                Direct Mail:{' '}
                <button
                  type="button"
                  onClick={copyEmail}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    color: 'var(--text)',
                    textDecoration: 'underline',
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                    fontSize: 'inherit',
                  }}
                >
                  contact@yuuki-honda.com {copiedMail ? '（コピーしました ✓）' : '（クリックでコピー）'}
                </button>
              </p>
            </div>
          </div>
          <div>
            {status === 'sent' ? (
              <div className="sent-box">
                <p>Thank you.</p>
                <p>メッセージを受け取りました。<br />内容を確認の上、2〜3営業日以内にご返信いたします。</p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  style={{
                    marginTop: '1.5rem',
                    background: 'none',
                    border: '1px solid var(--border)',
                    padding: '0.55rem 1.1rem',
                    fontSize: '0.72rem',
                    color: 'var(--text-dim)',
                    cursor: 'pointer',
                  }}
                >
                  フォームに戻る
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
                  <label htmlFor="f-name">お名前 / Name</label>
                  <input id="f-name" name="name" type="text" placeholder="Taro Yamada" required />
                </div>
                <div className="form-field">
                  <label htmlFor="f-email">メールアドレス / Email</label>
                  <input id="f-email" name="email" type="email" placeholder="your@email.com" required />
                </div>
                <div className="form-field">
                  <label htmlFor="f-type">お問い合わせ種別 / Type</label>
                  <select id="f-type" name="inquiry_type" required defaultValue="">
                    <option value="" disabled>選択してください</option>
                    <option value="Standard Session（デジタルポートレート）">Standard Session（デジタルポートレート）</option>
                    <option value="Wet Plate Session（湿板ポートレート）">Wet Plate Session（湿板ポートレート）</option>
                    <option value="Pixelplate（デジタル＆アナログ）">Pixelplate（デジタル＆アナログ）</option>
                    <option value="Premium Anniversary（記念撮影・出張等）">Premium Anniversary（記念撮影・お寺や神社への出張等）</option>
                    <option value="作品・デジタルアートのガラス湿板化（コラボ・特注）">作品・デジタルアートのガラス湿板化（コラボ・特注制作）</option>
                    <option value="Photolas（掲載情報の修正・削除・スポット推薦）">Photolas（掲載情報の修正・削除・スポット推薦）</option>
                    <option value="その他（ご質問・プロジェクト相談等）">その他（ご質問・プロジェクト相談等）</option>
                  </select>
                </div>
                <div className="form-field">
                  <label htmlFor="f-msg">メッセージ / Message</label>
                  <textarea
                    id="f-msg"
                    name="message"
                    rows={5}
                    placeholder="ご依頼内容、ご希望の日程、その他ご質問などをご記入ください。"
                    required
                  />
                </div>

                {status === 'error' && errorMsg && (
                  <p style={{ fontSize: '0.8rem', color: 'var(--rust-red)', lineHeight: 1.6 }}>
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  className="btn-submit"
                  disabled={status === 'sending'}
                  style={status === 'sending' ? { opacity: 0.6, cursor: 'wait' } : undefined}
                >
                  {status === 'sending' ? 'Sending...' : 'Send Message →'}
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
          <img src="/logo.png" alt="" aria-hidden="true" style={{ height: '40px' }} />
          <span className="footer__logo-text" style={{ display: 'none' }}>蟹と狼<span>.art</span></span>
        </a>
        <p className="footer__copy">© 2026 Yuuki Honda. All rights reserved.</p>
        <nav className="footer__social" aria-label="SNSリンク">
          <a href="https://photolas.org" target="_blank" rel="noopener noreferrer">Photolas</a>
          <a href="https://www.instagram.com/honda_yuuki_photo/" target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href="https://x.com/honyu1983" target="_blank" rel="noopener noreferrer">X / Twitter</a>
          <a href="mailto:contact@yuuki-honda.com">Mail</a>
        </nav>
      </div>
    </footer>
  )
}

/* ── App ─────────────────────────────────── */
export default function App() {
  const { theme, toggle } = useTheme()
  const [worksFilter, setWorksFilter] = useState<Filter>('all')

  return (
    <>
      <Nav theme={theme} toggleTheme={toggle} />
      <main>
        <Hero />
        <PhotolasStrip />
        <Services onViewWork={setWorksFilter} />
        <Projects />
        <Works activeFilter={worksFilter} setActiveFilter={setWorksFilter} />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

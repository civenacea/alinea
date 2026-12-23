'use client'

import Image from 'next/image'
import { MotionConfig, motion, type Variants } from 'framer-motion'
import { ArrowDown, ArrowUpRight, MoveUpRight } from 'lucide-react'

type Project = {
  slug: string
  title: string
  description: string
  typology: string
  location?: string
  scale?: string
  image?: string
  body: string
}

const services = [
  {
    index: '01',
    title: 'Residential construction',
    detail: 'Residential complexes, delivered with control from early coordination through final execution.',
  },
  {
    index: '02',
    title: 'Industrial & steel structures',
    detail: 'Steel-frame buildings and industrial facilities, managed with precision at every interface.',
  },
  {
    index: '03',
    title: 'Sports facilities',
    detail: 'Construction supervision for ambitious public and sporting environments.',
  },
]

const reveal: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
}

function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <a href="#home" className="brand-mark" aria-label="Seyed Ali Khorashadizadeh — home">
      <Image
        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Elegant%20Gold-Accented%20Portrait%20Emblem-xDoZU6u1gSVNl08HIUkrRu2bdBIWyp.png"
        alt="Gold and monochrome portrait emblem for Seyed Ali Khorashadizadeh"
        width={compact ? 48 : 58}
        height={compact ? 48 : 58}
        unoptimized
        priority
        className="brand-mark__image"
      />
      {!compact && <span className="brand-mark__name">Seyed Ali<br />Khorashadizadeh</span>}
    </a>
  )
}

function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <BrandMark />
        <nav aria-label="Main navigation" className="main-nav">
          <a href="#expertise">Expertise</a>
          <a href="#projects">Projects</a>
          <a href="#profile">Profile</a>
        </nav>
        <a className="header-contact" href="#contact">Let&apos;s talk <MoveUpRight aria-hidden="true" /></a>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-inner">
        <motion.div className="hero-copy" initial="hidden" animate="visible" variants={reveal}>
          <p className="eyebrow font-mono"><span className="eyebrow-line" /> Civil engineer · Architect</p>
          <h1>Built on<br /><span>clear intent.</span></h1>
          <p className="hero-description">Engineering discipline. Architectural perspective. Thoughtful delivery for projects built to last.</p>
          <div className="hero-actions">
            <a className="button button--gold" href="#projects">Explore selected work <ArrowUpRight aria-hidden="true" /></a>
            <a className="text-link" href="#profile">Discover my approach <ArrowDown aria-hidden="true" /></a>
          </div>
        </motion.div>
        <motion.div
          className="hero-identity"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.15 }}
        >
          <div className="hero-identity__rule" />
          <p className="hero-identity__name">Eng. Seyed Ali<br />Khorashadizadeh</p>
          <p className="hero-identity__degree">M.Sc. Architecture</p>
          <div className="hero-identity__monogram" aria-hidden="true">SA</div>
        </motion.div>
        <div className="hero-bottom"><span>01 / 04</span><span>Structure · Detail · Delivery</span><span>Scroll to explore ↓</span></div>
      </div>
    </section>
  )
}

function Expertise() {
  return (
    <section className="section expertise" id="expertise">
      <div className="section-heading">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.35 }} variants={reveal}>
          <p className="eyebrow font-mono"><span className="eyebrow-line" /> Capabilities</p>
          <h2>Built with<br /><em className="font-serif">purpose.</em></h2>
        </motion.div>
        <p className="section-intro">A measured, hands-on approach to construction management, supervision, and execution across complex project types.</p>
      </div>
      <div className="service-list">
        {services.map((service, index) => (
          <motion.article
            className="service-row"
            key={service.index}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut', delay: index * 0.08 } }}
            viewport={{ once: true, amount: 0.25 }}
          >
            <span className="service-index">{service.index}</span>
            <h3>{service.title}</h3>
            <p>{service.detail}</p>
            <ArrowUpRight aria-hidden="true" className="service-arrow" />
          </motion.article>
        ))}
      </div>
    </section>
  )
}

function Projects({ projects }: { projects: Project[] }) {
  return (
    <section className="section projects" id="projects">
      <div className="projects-heading">
        <div>
          <p className="eyebrow font-mono"><span className="eyebrow-line" /> Selected work</p>
          <h2>Scale meets<br /><em className="font-serif">precision.</em></h2>
        </div>
        <p className="section-intro">A cross-section of the environments where strong engineering and considered architecture meet.</p>
      </div>
      <div className="project-grid">
        {projects.map((project, index) => (
          <motion.article
            className={`project-card project-card--${index + 1}`}
            key={project.slug}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={reveal}
          >
            <div className="project-image">
              {project.image ? <Image src={project.image} alt={`${project.typology} — representative architectural imagery`} fill sizes="(max-width: 700px) 100vw, 50vw" unoptimized /> : <div className="project-image__fallback" />}
              <span className="project-image__index">0{index + 1}</span>
              <span className="project-image__label">Representative typology</span>
            </div>
            <div className="project-meta">
              <div><p className="project-type">{project.typology}</p><h3>{project.title}</h3></div>
              <ArrowUpRight aria-hidden="true" />
            </div>
            <p className="project-description">{project.description}</p>
            {(project.location || project.scale) && <div className="project-facts">{project.scale && <span>{project.scale}</span>}{project.location && <span>{project.location}</span>}</div>}
          </motion.article>
        ))}
      </div>
      <p className="portfolio-note">Portfolio profiles and project photography can be added in the content dashboard.</p>
    </section>
  )
}

function Profile() {
  return (
    <section className="profile" id="profile">
      <div className="profile-rule" />
      <div className="profile-content">
        <div className="profile-heading">
          <p className="eyebrow font-mono"><span className="eyebrow-line" /> The professional</p>
          <h2>One vision.<br /><em className="font-serif">Two disciplines.</em></h2>
        </div>
        <div className="profile-copy">
          <p className="profile-lead">I bring the rigor of civil engineering and the sensitivity of architecture to the realities of building.</p>
          <p>With an M.Sc. in Architecture and a civil engineering background, my work connects design intent to on-site decisions—coordinating teams, protecting quality, and keeping complex projects moving with clarity.</p>
          <a className="text-link text-link--dark" href="#contact">Start a conversation <ArrowUpRight aria-hidden="true" /></a>
        </div>
      </div>
      <div className="profile-footer"><span>Civil Engineering</span><span className="profile-footer__plus">+</span><span>M.Sc. Architecture</span><span className="profile-footer__equals">=</span><span>Considered delivery</span></div>
    </section>
  )
}

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-inner">
        <p className="eyebrow font-mono"><span className="eyebrow-line" /> Your next project</p>
        <h2>Let&apos;s build<br /><em className="font-serif">with intention.</em></h2>
        <a className="button button--gold" href="https://www.khorashadizadeh.ir">Visit khorashadizadeh.ir <ArrowUpRight aria-hidden="true" /></a>
      </div>
      <div className="contact-mark" aria-hidden="true">SA</div>
    </section>
  )
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <BrandMark compact />
      <p>Eng. Seyed Ali Khorashadizadeh<br />Civil Engineer · M.Sc. Architecture</p>
      <a href="#home">Back to top ↑</a>
      <span>© {new Date().getFullYear()} · khorashadizadeh.ir</span>
    </footer>
  )
}

export function BrandSite({ projects }: { projects: Project[] }) {
  return (
    <MotionConfig reducedMotion="user">
      <main>
        <SiteHeader />
        <Hero />
        <Expertise />
        <Projects projects={projects} />
        <Profile />
        <Contact />
        <SiteFooter />
      </main>
    </MotionConfig>
  )
}

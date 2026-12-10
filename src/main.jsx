import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/dm-sans/400.css'
import '@fontsource/dm-sans/500.css'
import '@fontsource/dm-sans/600.css'
import '@fontsource/playfair-display/400.css'
import '@fontsource/playfair-display/500.css'
import '@fontsource/playfair-display/600.css'
import './styles.css'
import { siteData as data } from './data'
import { scrollToSection, startSmoothScroll } from './scroll'

const waLink = `https://wa.me/${data.phoneDigits}?text=${encodeURIComponent(data.whatsappMessage)}`

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? '↗' : '→'}</span>
}

function CountUp({ target, suffix, label }) {
  const [count, setCount] = useState(0)
  const numberRef = useRef(null)

  useEffect(() => {
    const node = numberRef.current
    if (!node) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(target)
      return
    }

    let frame = 0
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      const duration = 1800
      const animate = (now) => {
        const progress = Math.min((now - start) / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 4)
        setCount(Math.round(target * eased))
        if (progress < 1) frame = requestAnimationFrame(animate)
      }
      frame = requestAnimationFrame(animate)
    }, { threshold: 0.55 })

    observer.observe(node)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [target])

  return <strong className="stat-value" ref={numberRef} aria-label={`${target}${suffix} ${label}`}>{count}{suffix}</strong>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
    const stopScroll = startSmoothScroll()
    const reveal = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          reveal.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })
    document.querySelectorAll('.reveal').forEach((el) => reveal.observe(el))
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      reveal.disconnect()
      window.removeEventListener('scroll', onScroll)
      stopScroll()
    }
  }, [])

  const closeMenu = () => setMenuOpen(false)
  const navigateToSection = (event, id) => {
    event.preventDefault()
    closeMenu()
    window.history.replaceState(null, '', `#${id}`)
    scrollToSection(id)
  }
  return <>
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <a className="wordmark" href="#inicio" onClick={(event) => navigateToSection(event, 'inicio')} aria-label="LCVAL Produções, início">LCVAL<span>Produções</span></a>
      <button className={`menu-toggle ${menuOpen ? 'active' : ''}`} onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen}><i/><i/></button>
      <nav className={menuOpen ? 'nav-open' : ''} aria-label="Navegação principal">
        <a href="#historia" onClick={(event) => navigateToSection(event, 'historia')}>Nossa essência</a>
        <a href="#historias" onClick={(event) => navigateToSection(event, 'historias')}>Histórias</a>
        <a href="#servicos" onClick={(event) => navigateToSection(event, 'servicos')}>Experiência</a>
        <a className="nav-cta" href={waLink} target="_blank" rel="noreferrer">Vamos conversar <Arrow diagonal /></a>
      </nav>
    </header>

    <main>
      <section className="hero" id="inicio">
        <div className="hero-photo" role="img" aria-label="Casal celebrando o casamento ao ar livre" />
        <div className="hero-wash" />
        <div className="hero-content">
          <p className="eyebrow light"><span className="eyebrow-dot"/> FOTOGRAFIA & FILMES DE CASAMENTO · SÃO PAULO</p>
          <h1>O amor acontece.<br/><em>A gente guarda.</em></h1>
          <div className="hero-bottom">
            <p>Imagens para sentir de novo.<br/>Memórias para levar a vida toda.</p>
            <a className="circle-link" href="#historias" aria-label="Conheça as histórias"><span>Conheça<br/>as histórias</span><Arrow /></a>
          </div>
        </div>
        <div className="hero-index"><span>01</span><i/>04</div>
        <div className="hero-caption">UMA HISTÓRIA, UM JEITO DE AMAR</div>
      </section>

      <section className="intro" id="historia">
        <div className="intro-layout">
          <div className="intro-visual reveal">
            <img src="/img/memorias.webp" alt="Registro de casamento feito pela equipe LCVAL" loading="lazy" />
            <div className="intro-visual-shade" />
            <span className="intro-photo-index">LCVAL <i/> CASAMENTOS REAIS</span>
            <div className="intro-photo-note"><span>O DIA PASSA</span><b>O sentimento<br/>fica.</b></div>
            <span className="intro-photo-seal" aria-hidden="true"><i>VIVER</i><b>✳</b><i>GUARDAR</i></span>
          </div>
          <div className="intro-copy">
            <div className="intro-label reveal"><span className="eyebrow">UM OLHAR PRESENTE</span><span className="small-line"/></div>
            <h2 className="reveal">O dia passa.<br/><em>O que vocês<br/>sentem, fica.</em></h2>
            <p className="reveal">Um abraço apertado, o olhar antes da cerimônia, a alegria que toma conta da pista. A LCVAL acompanha cada história com cuidado para que vocês possam viver o dia — e revivê-lo depois, em cada imagem.</p>
            <a href={waLink} className="text-link reveal" target="_blank" rel="noreferrer">Conte pra gente como vocês imaginam esse dia <Arrow diagonal /></a>
          </div>
        </div>
        <div className="intro-stats">
          {data.stats.map((item, index) => <div className="stat reveal" key={item.label} style={{'--stat-order': index}}><span className="stat-index">0{index + 1} / LCVAL</span><CountUp target={item.target} suffix={item.suffix} label={item.label}/><span className="stat-label">{item.label}</span><span className="stat-progress"><i/></span></div>)}
          <div className="stat-note reveal"><span>O QUE NOS MOVE</span><p>Cada celebração tem seu próprio ritmo.<br/>Nosso trabalho é estar atentos a ele.</p><i aria-hidden="true">✳</i></div>
        </div>
      </section>

      <section className="stories section-pad" id="historias">
        <div className="section-heading reveal">
          <div><span className="eyebrow">PORTFÓLIO</span><h2>Histórias que<br/><em>merecem ser lembradas.</em></h2></div>
          <p>Momentos reais, sem pedir licença para acontecer. Um recorte do que torna cada casamento só de vocês.</p>
        </div>
        <div className="story-grid">
          {data.stories.map((story, i) => <article className={`story-card story-${i + 1} reveal`} key={story.title}>
            <div className="story-image"><img src={story.image} alt={story.alt} loading="lazy"/><span className="story-number">0{i + 1}</span><span className="story-open"><Arrow diagonal /></span></div>
            <div className="story-meta"><span>{story.category}</span><h3>{story.title}</h3></div>
          </article>)}
        </div>
      </section>

      <section className="manifesto">
        <div className="manifesto-image" role="img" aria-label="Detalhe delicado de uma celebração de casamento" />
        <div className="manifesto-copy reveal"><span className="eyebrow light">O JEITO LCVAL</span><h2>Não dirigimos<br/>o amor. <em>Observamos.</em></h2><p>Acreditamos que as melhores imagens nascem quando vocês se esquecem da câmera. Por isso, estamos perto o bastante para perceber — e discretos o bastante para deixar acontecer.</p><a href={waLink} className="light-link" target="_blank" rel="noreferrer">Conheça nosso jeito de trabalhar <Arrow diagonal /></a></div>
        <span className="manifesto-mark">LCVAL · DESDE O PRIMEIRO OLHAR</span>
      </section>

      <section className="services" id="servicos">
        <div className="services-inner">
          <div className="services-intro">
            <div className="services-heading reveal"><span className="eyebrow">UMA EXPERIÊNCIA COMPLETA</span><h2>Do primeiro encontro<br/><em>ao último abraço.</em></h2></div>
            <div className="services-intro-side reveal"><p>Um cuidado atento em cada capítulo — para vocês viverem o dia por inteiro.</p><a href={waLink} target="_blank" rel="noreferrer">CONTE SOBRE O SEU DIA <Arrow diagonal /></a><span className="services-scroll-cue"><i/> EXPLORE OS SERVIÇOS</span></div>
          </div>
          <div className="services-ribbon" aria-hidden="true"><div className="services-ribbon-track"><div className="services-ribbon-group"><span>FOTOGRAFIA</span><i>✳</i><span>FILME</span><i>✳</i><span>PRÉ-WEDDING</span><i>✳</i><span>ÁLBUNS</span><i>✳</i></div><div className="services-ribbon-group"><span>FOTOGRAFIA</span><i>✳</i><span>FILME</span><i>✳</i><span>PRÉ-WEDDING</span><i>✳</i><span>ÁLBUNS</span><i>✳</i></div></div></div>
          <div className="service-grid">
            {data.services.map((service, index) => <a className={`service-card service-card-${index + 1} reveal`} href={waLink} target="_blank" rel="noreferrer" aria-label={`Conversar sobre ${service.title}`} key={service.number} style={{'--card-order': index}}>
              <div className="service-card-photo"><img src={service.image} alt={service.alt} loading="lazy"/><span className="service-card-index">{service.number} <i/> 04</span><span className="service-card-arrow"><Arrow diagonal /></span><div className="service-card-shade"/><div className="service-card-copy"><span>LCVAL PRODUÇÕES <i/> CASAMENTOS</span><h3>{service.title}</h3><p>{service.description}</p></div></div>
            </a>)}
          </div>
          <div className="services-bottom reveal"><span>DO COMEÇO AO ÚLTIMO DETALHE</span><span className="services-bottom-line"/><span>LCVAL · SÃO PAULO E REGIÃO</span></div>
        </div>
      </section>

      <section className="closing" id="contato">
        <div className="closing-card">
          <div className="closing-visual">
            <img className="closing-photo" src="/img/milena-enzo.webp" alt="Milena e Enzo em um momento do casamento registrado pela LCVAL" loading="lazy" />
            <div className="closing-photo-shade" />
            <span className="closing-photo-caption">LCVAL <i/> HISTÓRIAS REAIS</span>
            <div className="closing-photo-stamp" aria-hidden="true"><span>UM DIA</span><b>∞</b><span>PARA SEMPRE</span></div>
          </div>
          <div className="closing-copy">
            <div className="closing-kicker reveal"><span className="closing-live-dot"/> VAMOS FALAR SOBRE O SEU DIA?</div>
            <h2 className="closing-title reveal">Uma história<br/>como a de vocês<br/><em>merece ser lembrada.</em></h2>
            <p className="closing-description reveal">Conte um pouco sobre a celebração que estão planejando. A equipe LCVAL conversa com vocês e prepara uma proposta para esse dia.</p>
            <a className="closing-cta reveal" href={waLink} target="_blank" rel="noreferrer"><span>Começar uma conversa</span><span className="closing-cta-arrow"><Arrow diagonal /></span></a>
            <div className="closing-details reveal"><div><span>ONDE</span><strong>São Paulo e região</strong></div><div><span>O QUE REGISTRAMOS</span><strong>Foto · filme · álbum</strong></div></div>
            <div className="closing-orbit" aria-hidden="true"><i/><i/><i/></div>
          </div>
        </div>
        <div className="closing-marquee" aria-hidden="true"><div className="closing-marquee-track"><div className="closing-marquee-group"><span>VOCÊS VIVEM</span><i>✳</i><span>A GENTE GUARDA</span><i>✳</i><span>CADA DETALHE IMPORTA</span><i>✳</i><span>EMOÇÕES DE VERDADE</span><i>✳</i><span>HISTÓRIAS PARA REVIVER</span><i>✳</i><span>O DIA DE VOCÊS</span></div><div className="closing-marquee-group"><span>VOCÊS VIVEM</span><i>✳</i><span>A GENTE GUARDA</span><i>✳</i><span>CADA DETALHE IMPORTA</span><i>✳</i><span>EMOÇÕES DE VERDADE</span><i>✳</i><span>HISTÓRIAS PARA REVIVER</span><i>✳</i><span>O DIA DE VOCÊS</span></div></div></div>
      </section>
    </main>

    <footer className="footer">
      <div className="footer-top"><a className="wordmark footer-logo" href="#inicio">LCVAL<span>Produções</span></a><p>Fotografia & filmes<br/>de casamento · São Paulo</p><div className="footer-contact"><span>FALE COM A GENTE</span><a href={waLink} target="_blank" rel="noreferrer">{data.phoneDisplay} <Arrow diagonal /></a><a className="footer-instagram" href={data.instagramUrl} target="_blank" rel="noreferrer">Instagram @lcvalprod <Arrow diagonal /></a></div></div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} LCVAL Produções</span><a href="https://bitsbyte.com.br" target="_blank" rel="noreferrer">Desenvolvido por <b>BitsByte</b></a><a href="#inicio">Voltar ao início ↑</a></div>
    </footer>
    <a className={`mobile-cta ${scrolled ? 'show' : ''}`} href={waLink} target="_blank" rel="noreferrer">Falar sobre meu casamento <Arrow diagonal /></a>
  </>
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>)

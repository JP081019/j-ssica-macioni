import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import arrowUpRight from 'bootstrap-icons/icons/arrow-up-right.svg?url'
import arrowDownRight from 'bootstrap-icons/icons/arrow-down-right.svg?url'
import xLg from 'bootstrap-icons/icons/x-lg.svg?url'
import list from 'bootstrap-icons/icons/list.svg?url'
import arrowDown from 'bootstrap-icons/icons/arrow-down.svg?url'
import arrowRight from 'bootstrap-icons/icons/arrow-right.svg?url'
import plus from 'bootstrap-icons/icons/plus.svg?url'
import cameraVideo from 'bootstrap-icons/icons/camera-video.svg?url'
import people from 'bootstrap-icons/icons/people.svg?url'
import chatDots from 'bootstrap-icons/icons/chat-dots.svg?url'
import instagramIcon from 'bootstrap-icons/icons/instagram.svg?url'
import plusLg from 'bootstrap-icons/icons/plus-lg.svg?url'
import whatsappIcon from 'bootstrap-icons/icons/whatsapp.svg?url'
import { articles, conversation, faq, instagram, nav, portrait, steps, whatsapp } from './content'
import './styles.css'

const number = (n: number) => String(n).padStart(2, '0')
const ease = [0.22, 1, 0.36, 1] as const

const icons: Readonly<Record<string, string>> = { 'arrow-up-right': arrowUpRight, 'arrow-down-right': arrowDownRight, 'x-lg': xLg, 'list': list, 'arrow-down': arrowDown, 'arrow-right': arrowRight, 'plus': plus, 'camera-video': cameraVideo, 'people': people, 'chat-dots': chatDots, 'instagram': instagramIcon, 'plus-lg': plusLg, 'whatsapp': whatsappIcon }

function Icon({ name }: { name: string }) {
  return <span className="bi" aria-hidden="true" style={{ maskImage: `url("${icons[name]}")` }} />
}

function Contact({ secondary = false }: { secondary?: boolean }) {
  return <a className={`cta ${secondary ? 'cta--secondary' : ''}`} href={whatsapp} target="_blank" rel="noopener noreferrer">
    <span>Conversar sobre atendimento</span><Icon name="arrow-up-right" />
  </a>
}

function Marker({ n, label }: { n: string; label: string }) {
  return <p className="marker"><span>{n}</span><span aria-hidden="true" />{label}</p>
}

function Dialog({ open, close, label, kind, children }: {
  open: boolean; close: () => void; label: string; kind: 'nav' | 'reader'; children: ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])
  return <dialog ref={ref} className={`dialog dialog--${kind}`} aria-labelledby={label}
    onCancel={event => { event.preventDefault(); close() }}
    onClick={event => { if (event.target === event.currentTarget) close() }}>
    <div className="dialog-shell">
      <button type="button" className="icon-button dialog-close" aria-label="Fechar" onClick={close}><Icon name="x-lg" /></button>
      {children}
    </div>
  </dialog>
}

function Header() {
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState('inicio')
  useEffect(() => {
    const targets = nav.flatMap(([id]) => {
      const el = document.getElementById(id)
      return el ? [el] : []
    })
    const sync = () => {
      const line = window.innerHeight * .33
      const active = [...targets].reverse().find(el => el.getBoundingClientRect().top <= line)
      setCurrent(active?.id ?? 'inicio')
    }
    sync()
    window.addEventListener('scroll', sync, { passive: true })
    window.addEventListener('resize', sync)
    return () => {
      window.removeEventListener('scroll', sync)
      window.removeEventListener('resize', sync)
    }
  }, [])
  const list = (mobile = false) => nav.map(([id, label], i) =>
    <a href={'#' + id} className="nav-link" key={id} aria-current={current === id ? 'location' : undefined} onClick={mobile ? () => setOpen(false) : undefined}>
      {mobile && <span className="mobile-index">{number(i + 1)}</span>}{label}{mobile && <Icon name="arrow-down-right" />}
    </a>)
  return <>
    <a href="#conteudo" className="skip">Pular para o conteúdo</a>
    <header className="header">
      <div className="header-inner wrap">
        <a href="#inicio" className="wordmark" aria-label="Jéssica Macioni, início">
          <span>Jéssica Macioni<span className="brand-dot">.</span></span>
          <small>Psicóloga clínica</small>
        </a>
        <nav className="desktop-nav" aria-label="Navegação principal">{list()}</nav>
        <div className="header-cta"><Contact /></div>
        <button className="icon-button menu-trigger" type="button" aria-label="Abrir menu" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)}>
          <Icon name="list" />
        </button>
      </div>
    </header>
    <Dialog kind="nav" label="menu-label" open={open} close={() => setOpen(false)}>
      <p className="marker" id="menu-label">Índice do site</p>
      <nav aria-label="Navegação para celular" className="mobile-nav">{list(true)}</nav>
      <Contact />
    </Dialog>
  </>
}

function Hero() {
  const target = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target, offset: ['start start', 'end start'] })
  const move = useTransform(scrollYProgress, [0, .25, .64], [0, 9, -7])
  const grow = useTransform(scrollYProgress, [0, .25, .64], [.97, .99, 1.03])
  const portraitScale = useTransform(scrollYProgress, [0, .6], [1.05, 1])
  return <section ref={target} className="hero" id="inicio" aria-labelledby="hero-title">
    <div className="wrap hero-inner">
      <div className="hero-kicker"><Marker n="01" label="O espaço entre as palavras" /><span>Atendimento online · CRP 06/195200</span></div>
      <div className="hero-grid">
        <div className="hero-copy">
          <motion.h1 id="hero-title" initial={reduced ? false : { y: 9 }} animate={{ y: 0 }} transition={{ duration: .64, ease }}>
            Nem sempre é fácil <motion.span style={reduced ? undefined : { x: move }}>colocar em palavras</motion.span> o que sentimos.
          </motion.h1>
          <p className="hero-note">E tudo bem <em>começar</em> por aí.</p>
          <p className="hero-description">Um espaço de escuta, construção e responsabilidade no processo terapêutico.</p>
          <div className="hero-actions">
            <Contact />
            <a className="cta cta--secondary" href="#sobre">Conheça meu trabalho <Icon name="arrow-down-right" /></a>
          </div>
        </div>
        <figure className="hero-figure">
          <motion.div className="portrait-circle" style={reduced ? undefined : { scale: grow }}
            initial={reduced ? false : { clipPath: 'circle(44%)' }} animate={{ clipPath: 'circle(71%)' }} transition={{ duration: .9, ease }}>
            <motion.img src={portrait} alt="Retrato de Jéssica Macioni" width="1024" height="1024" fetchPriority="high" style={reduced ? undefined : { scale: portraitScale }} />
          </motion.div>
        </figure>
      </div>
      <div className="hero-foot"><a href="#psicoterapia" className="editorial-link"><Icon name="arrow-down" /> Continue a leitura</a><span>Escuta · Reflexão · Construção</span></div>
    </div>
  </section>
}

function Conversation() {
  const [selected, setSelected] = useState(0)
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const current = conversation[selected]
  const reduced = useReducedMotion()
  const keyDown = (event: KeyboardEvent, index: number) => {
    let next: number
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % conversation.length
    else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index + conversation.length - 1) % conversation.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = conversation.length - 1
    else return
    event.preventDefault()
    setSelected(next)
    refs.current[next]?.focus()
  }
  return <section className="conversation" id="psicoterapia" aria-labelledby="conversation-title">
    <div className="wrap">
      <Marker n="02" label="Dois lados da conversa" />
      <div className="section-intro conversation-intro">
        <h2 id="conversation-title">Nem toda pergunta precisa de uma resposta pronta.</h2>
        <div><p className="script-note">Às vezes, precisa de <em>espaço.</em></p><p>Algumas reflexões para compreender melhor o que é a psicoterapia e como uma conversa pode começar.</p></div>
      </div>
      <div className="conversation-panels">
        <div className="question-side">
          <p className="eyebrow">Ponto de partida</p>
          <div role="tablist" aria-label="Perguntas sobre psicoterapia" aria-orientation="vertical">
            {conversation.map(({ q }, i) => <button type="button" role="tab" aria-selected={i === selected}
              aria-controls={`reflection-${i}`} id={`question-${i}`} tabIndex={i === selected ? 0 : -1}
              ref={el => { refs.current[i] = el }} key={q} onClick={() => setSelected(i)} onKeyDown={event => keyDown(event, i)}>
              <span>{number(i + 1)}</span><span>{q}</span><Icon name={i === selected ? 'arrow-right' : 'plus'} />
            </button>)}
          </div>
        </div>
        <div className="reflection-side">
          {conversation.map((_, i) => <div key={i} role="tabpanel" id={`reflection-${i}`} aria-labelledby={`question-${i}`} tabIndex={0} hidden={i !== selected}>
            {i === selected && <motion.div className="reflection-copy" key={i} initial={reduced ? false : { opacity: .25, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .32, ease }}>
              <p className="eyebrow">Uma maneira de olhar <span>{number(i + 1)} / 04</span></p>
              <span className="reflection-mark" aria-hidden="true">“</span>
              <h3>{current.t}</h3><p>{current.a}</p>
            </motion.div>}
          </div>)}
        </div>
      </div>
      <p className="section-end">Toda história merece ser escutada com respeito.</p>
    </div>
  </section>
}

function About() {
  return <section id="sobre" className="about">
    <div className="wrap">
      <Marker n="03" label="Sobre Jéssica" />
      <div className="about-grid">
        <figure className="about-figure">
          <div className="about-photo"><img src={portrait} alt="" width="1024" height="1024" loading="lazy" /></div>
          <figcaption><span>Perfil profissional</span><span>01 / JFM</span></figcaption>
        </figure>
        <div className="about-copy">
          <h2>Antes de qualquer conversa, uma apresentação.</h2>
          <p className="script-note">Prazer, sou <em>Jéssica.</em></p>
          <p>Sou Jéssica Fernanda Macioni, psicóloga clínica. Meu trabalho é voltado ao atendimento online de adultos e adolescentes.</p>
          <p>A escuta, a construção e a responsabilidade fazem parte de como apresento meu trabalho. Aqui, você pode conhecer a proposta de atendimento, ler reflexões e encontrar um caminho para conversar comigo.</p>
          <dl className="credentials"><div><dt>Profissão</dt><dd>Psicóloga clínica</dd></div><div><dt>Registro informado no perfil</dt><dd>CRP 06/195200</dd></div></dl>
          <Contact />
        </div>
      </div>
    </div>
  </section>
}

function Care() {
  return <section className="care" id="atendimento">
    <div className="wrap">
      <Marker n="04" label="Atendimento online" />
      <div className="section-intro"><h2>Como uma conversa pode começar?</h2><p>Conheça algumas informações sobre o atendimento e o primeiro contato.</p></div>
      <ol className="steps">{steps.map(({ icon, title, text }, i) => <li key={title}>
        <div className="step-label"><span>{number(i + 1)}</span><Icon name={icon} /></div><h3>{title}</h3><p>{text}</p>
      </li>)}</ol>
      <Contact secondary />
    </div>
  </section>
}

function Cover({ index }: { index: number }) {
  return <div className={`cover-art cover-art--${index}`} aria-hidden="true">
    {index === 0 ? <svg viewBox="0 0 300 176" fill="none"><path d="M0 89h300M150 0v176" stroke="currentColor" strokeOpacity=".25"/><path d="M25 89c40-74 83-74 125 0s85 74 125 0M25 89c40 74 83 74 125 0s85-74 125 0" stroke="currentColor" strokeWidth="1.5"/><circle cx="150" cy="89" r="6" fill="currentColor"/></svg> :
      index === 1 ? <svg viewBox="0 0 300 176" fill="none"><path d="M45 154h208M45 24h208" stroke="currentColor" strokeOpacity=".28"/><circle cx="120" cy="89" r="51" stroke="currentColor"/><circle cx="173" cy="89" r="51" stroke="currentColor"/><path d="m146 53 22 36-22 36-22-36z" fill="currentColor" fillOpacity=".38"/></svg> :
        <svg viewBox="0 0 300 176" fill="none"><path d="M150 10v156M27 88h246" stroke="currentColor" strokeOpacity=".23"/>{[16, 35, 54, 73].map(r => <ellipse key={r} cx="150" cy="88" rx={r * 1.45} ry={r} stroke="currentColor" />)}<circle cx="150" cy="88" r="4" fill="currentColor"/></svg>}
  </div>
}

function Journal() {
  const [article, setArticle] = useState<(typeof articles)[number] | undefined>()
  return <section className="journal" id="reflexoes">
    <div className="wrap">
      <Marker n="05" label="Revista de Pensamentos" />
      <div className="section-intro"><h2>Algumas ideias merecem mais espaço.</h2><p className="script-note"><em>Para refletir.</em></p></div>
      <div className="journal-meta"><span>Caderno de Reflexões</span><span>Edição piloto / 003 leituras</span></div>
      <div className="covers">
        {articles.map((item, i) => <button className="cover" key={item.id} onClick={() => setArticle(item)} type="button" aria-haspopup="dialog">
          <span className="cover-top"><span>Reflexão {number(i + 1)}</span><span>{item.category}</span></span>
          <Cover index={i} />
          <span className="cover-title">{item.title}</span><span className="cover-excerpt">{item.excerpt}</span>
          <span className="cover-link">Ler reflexão <Icon name="arrow-up-right" /></span>
        </button>)}
      </div>
      <a className="editorial-link journal-link" href={instagram} target="_blank" rel="noopener noreferrer"><Icon name="instagram" /> Mais reflexões no Instagram <Icon name="arrow-up-right" /></a>
    </div>
    <Dialog open={Boolean(article)} close={() => setArticle(undefined)} label="reader-title" kind="reader">
      {article && <article className="reading">
        <Marker n={number(articles.indexOf(article) + 1)} label={article.category} />
        <h2 id="reader-title">{article.title}</h2>
        <p className="reading-byline">Texto de demonstração editorial · sujeito à revisão profissional</p>
        {article.paragraphs.map(text => <p key={text}>{text}</p>)}
        <a className="editorial-link" href={instagram} target="_blank" rel="noopener noreferrer"><Icon name="instagram" /> Instagram profissional <Icon name="arrow-up-right" /></a>
      </article>}
    </Dialog>
  </section>
}

function Faq() {
  return <section id="duvidas" className="faq">
    <div className="wrap faq-grid">
      <div><Marker n="06" label="Perguntas frequentes" /><h2>Antes de começar, algumas informações.</h2></div>
      <div className="faq-list">{faq.map(([q, a], i) => <details name="faq" key={q}>
        <summary><span>{number(i + 1)}</span><span>{q}</span><Icon name="plus-lg" /></summary>
        <div className="faq-answer"><p>{a}</p></div>
      </details>)}</div>
    </div>
  </section>
}

function Footer() {
  const [privacy, setPrivacy] = useState(false)
  return <footer id="contato">
    <div className="closing"><div className="wrap">
      <Marker n="07" label="A última página" />
      <div className="closing-grid"><h2>Talvez a próxima <em>conversa</em> comece por aqui.</h2>
        <div><p>Se desejar saber mais sobre o atendimento psicológico, entre em contato para esclarecer suas dúvidas.</p><Contact /></div></div>
    </div></div>
    <div className="back-cover"><div className="wrap">
      <div className="footer-grid">
        <div className="footer-id"><p className="eyebrow">Escuta · Reflexão · Construção</p><strong>Jéssica<br/>Macioni<span>.</span></strong></div>
        <nav aria-label="Navegação do rodapé"><p className="eyebrow">Navegue</p>{nav.map(([id,label]) => <a className="editorial-link" key={id} href={'#'+id}>{label}<Icon name="arrow-up-right"/></a>)}</nav>
        <div><p className="eyebrow">Conecte-se</p>
          <a className="editorial-link" href={instagram} target="_blank" rel="noopener noreferrer"><Icon name="instagram"/> Instagram <Icon name="arrow-up-right"/></a>
          <a className="editorial-link" href={whatsapp} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp"/> WhatsApp <Icon name="arrow-up-right"/></a>
          <a className="editorial-link" href="#atendimento"><Icon name="camera-video"/> Atendimento online <Icon name="arrow-up-right"/></a>
        </div>
      </div>
      <div className="legal">
        <p>© {new Date().getFullYear()} Jéssica Fernanda Macioni · Psicóloga clínica · CRP 06/195200. Direitos reservados.</p>
        <button className="editorial-link" type="button" onClick={() => setPrivacy(true)} aria-haspopup="dialog">Privacidade <Icon name="arrow-up-right"/></button>
        <a className="editorial-link" href="https://jpcreative.com.br/" target="_blank" rel="noopener noreferrer">Desenvolvido por JP Creative <Icon name="arrow-up-right"/></a>
      </div>
    </div></div>
    <Dialog open={privacy} close={() => setPrivacy(false)} label="privacy-title" kind="reader">
      <article className="reading">
        <Marker n="07" label="Informação sobre a prévia" /><h2 id="privacy-title">Privacidade</h2>
        <p>Esta prévia local não contém formulários, não usa cookies de medição e não coleta informações clínicas. As fontes tipográficas são obtidas via Google Fonts.</p>
        <p>Os links de WhatsApp, Instagram e JP Creative abrem serviços externos. Antes de enviar uma mensagem, confira o destinatário e evite incluir informações sensíveis no primeiro contato.</p>
        <p>A política da versão pública deve refletir as ferramentas de hospedagem e contato escolhidas para o lançamento.</p>
      </article>
    </Dialog>
  </footer>
}

createRoot(document.getElementById('root')!).render(<>
  <Header />
  <main id="conteudo" tabIndex={-1}><Hero/><Conversation/><About/><Care/><Journal/><Faq/></main>
  <Footer />
</>)

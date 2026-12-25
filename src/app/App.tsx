import { useEffect, useState } from 'react'
import * as C from '../data/content'
import { Contact, Projects, Social } from '../features/portfolio/pages'
import { Home, About, NotFound } from '../features/portfolio/home'
import { Experience, Skills } from '../features/portfolio/career'
import { Vdi } from '../features/projects/vdi'
import { Cape } from '../features/projects/cape'
import { TipJar } from '../features/projects/tipjar'
import { Capsule } from '../features/projects/capsule'
import { Utm } from '../features/projects/utm'
import { Audata } from '../features/projects/audata'
import { ProjectDemo } from '../features/projects/demo'
import { PageHeader, TagList } from '../components'

type T = (l: C.L) => string

function App() {
	const [hash, setHash] = useState(location.hash)
	const [lang, setLang] = useState<0 | 1>(() => {
		try {
			return localStorage.getItem('lang') === '1' ? 1 : 0
		} catch {
			return 0
		}
	})
	const [menu, setMenu] = useState(false)
	useEffect(() => {
		const f = () => {
			if (location.hash === '#main-content') return
			setHash(location.hash)
			setMenu(false)
			scrollTo({ top: 0, behavior: 'auto' })
		}
		addEventListener('hashchange', f)
		return () => removeEventListener('hashchange', f)
	}, [])
	useEffect(() => {
		const f = (event: KeyboardEvent) => {
			if (event.key === 'Escape') setMenu(false)
		}
		addEventListener('keydown', f)
		return () => removeEventListener('keydown', f)
	}, [])
	useEffect(() => {
		document.documentElement.lang = lang ? 'ru' : 'en'
		try {
			localStorage.setItem('lang', String(lang))
		} catch {}
	}, [lang])
	const t: T = (l) => l[lang]
	const [page = '', id] = hash.replace(/^#\/?/, '').split('/')
	const title = t(C.nav.find((n) => n[0] === page)?.[1] ?? ['404', '404'])
	const project = C.projects.find((p) => p.id === id)
	useEffect(() => {
		const pageTitle = `${project?.name ?? title} | Sheiko Egor`
		document.title = pageTitle
		const description = project?.desc[lang] ?? C.ui.intro[lang]
		let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
		if (!meta) {
			meta = document.createElement('meta')
			meta.name = 'description'
			document.head.append(meta)
		}
		meta.content = description
	}, [project, title, lang])

	let body
	if (!page) body = <Home lang={lang} />
	else if (page === 'projects' && id === 'vdi') body = <Vdi lang={lang} />
	else if (page === 'projects' && id === 'capebridge') body = <Cape lang={lang} />
	else if (page === 'projects' && id === 'tipjar') body = <TipJar lang={lang} />
	else if (page === 'projects' && id === 'capsule') body = <Capsule lang={lang} />
	else if (page === 'projects' && id === 'utm') body = <Utm lang={lang} />
	else if (page === 'projects' && id === 'audata') body = <Audata lang={lang} />
	else if (page === 'projects' && project)
		body = (
			<>
				<PageHeader
					file={`projects / ${project.id}.sh`}
					title={project.name}
					description={t(project.desc)}
				/>
				<TagList items={project.tags} />
				<p className="row">
					{project.repo && <a href={project.repo}>GitHub ↗</a>}
					{project.site && <a href={project.site}>Web ↗</a>}
				</p>
				<ProjectDemo key={project.id} p={project} t={t} />
			</>
		)
	else if (page === 'projects' && !id)
		body = (
			<>
				<Projects lang={lang} />
			</>
		)
	else if (page === 'experience') body = <Experience lang={lang} />
	else if (page === 'skills') body = <Skills lang={lang} />
	else if (page === 'about') body = <About lang={lang} />
	else if (page === 'contact') body = <Contact lang={lang} />
	else body = <NotFound lang={lang} />

	return (
		<>
			<a className="skip-link" href="#main-content">
				Skip to content
			</a>
			<nav aria-label="Primary navigation">
				<a className="logo" href="#/">
					Sheiko Egor
				</a>
				<button
					className="btn burger"
					aria-label={menu ? 'Close navigation menu' : 'Open navigation menu'}
					aria-controls="primary-links"
					aria-expanded={menu}
					onClick={() => setMenu(!menu)}
				>
					{menu ? '×' : '☰'}
				</button>
				<div id="primary-links" className={'links' + (menu ? ' open' : '')}>
					{C.nav.map(([k, n]) => (
						<a
							key={k}
							href={`#/${k}`}
							className={k === page ? 'active' : ''}
							aria-current={k === page ? 'page' : undefined}
						>
							{t(n)}
						</a>
					))}
				</div>
				<button className="btn" onClick={() => setLang(lang ? 0 : 1)}>
					{lang ? 'EN' : 'RU'}
				</button>
				<a className="btn cv" href={C.links.cv} download>
					&lt; {t(C.ui.cv)} /&gt;
				</a>
			</nav>
			<main id="main-content">{body}</main>
			<footer>
				<div>
					<b>Sheiko Egor</b>
					<br />
					<small>Build. Ship. Scale. // Aktobe, KZ</small>
				</div>
				<Social />
				<a className="btn" href="#/contact">
					{t(C.ui.touch)} →
				</a>
			</footer>
		</>
	)
}
export { App }

import { useState } from 'react'
import {
	siClaude,
	siCoinbase,
	siDocker,
	siGit,
	siGithub,
	siGo,
	siGooglegemini,
	siJavascript,
	siLetsencrypt,
	siNextdotjs,
	siNginx,
	siPostgresql,
	siPostman,
	siPython,
	siReact,
	siSolidity,
	siSvelte,
	siSwagger,
	siTelegram,
	siTypescript,
	siVite,
	siWagmi,
	siX,
} from 'simple-icons'
const I = {
	siClaude,
	siCoinbase,
	siDocker,
	siGit,
	siGithub,
	siGo,
	siGooglegemini,
	siJavascript,
	siLetsencrypt,
	siNextdotjs,
	siNginx,
	siPostgresql,
	siPostman,
	siPython,
	siReact,
	siSolidity,
	siSvelte,
	siSwagger,
	siTelegram,
	siTypescript,
	siVite,
	siWagmi,
	siX,
}
import * as C from '../../data/content'
import { PageHeader } from '../../components'

const key: Record<string, string> = {
	Go: 'siGo',
	Fiber: 'siGo',
	PostgreSQL: 'siPostgresql',
	Base: 'siCoinbase',
	Stacks: 'siStacks',
	Solidity: 'siSolidity',
	wagmi: 'siWagmi',
	Docker: 'siDocker',
	'Docker Compose': 'siDocker',
	Nginx: 'siNginx',
	SSL: 'siLetsencrypt',
	Git: 'siGit',
	TypeScript: 'siTypescript',
	JavaScript: 'siJavascript',
	React: 'siReact',
	'React Native': 'siReact',
	'Next.js': 'siNextdotjs',
	Svelte: 'siSvelte',
	Vite: 'siVite',
	'Gemini API': 'siGooglegemini',
	'Claude API': 'siClaude',
	Swagger: 'siSwagger',
	Postman: 'siPostman',
	Python: 'siPython',
}
const Icon = ({ n }: { n: string }) => {
	const i = (I as unknown as Record<string, { path: string }>)[n]
	return (
		<svg className="ico" viewBox="0 0 24 24" aria-hidden>
			<path
				d={
					i?.path ??
					'M8 6 2 12l6 6 1.500-1.5L5 12l4.500-4.500zm8 0-1.500 1.5L19 12l-4.500 4.500L16 18l6-6z'
				}
			/>
		</svg>
	)
}
export const SkillList = ({ list }: { list: string[] }) => (
	<div className="row">
		{list.map((x) => (
			<span className="skill" key={x}>
				<Icon n={key[x]} />
				{x}
			</span>
		))}
	</div>
)

const contacts = [
	['Email Address', 'qwaq.dev@gmail.com', '', C.links.email, 'OPEN'],
	['Telegram Handle', '@qwaq_dev', 'siTelegram', C.links.telegram, 'CHAT →'],
	['GitHub Profile', 'github.com/QwaQ-dev', 'siGithub', C.links.github, 'VIEW →'],
	['LinkedIn', 'linkedin.com/in/Yegor-Sheiko', 'in', C.links.linkedin, 'CONNECT →'],
	['X', 'x.com/qwaq_dev', 'siX', C.links.x, 'FOLLOW →'],
]
const Glyph = ({ n }: { n: string }) => (n === 'in' ? <b>in</b> : n ? <Icon n={n} /> : <b>✉</b>)
export const Social = () => (
	<div className="row social">
		{contacts.slice(1).map((c) => (
			<a key={c[0]} href={c[3]} aria-label={c[0]}>
				<Glyph n={c[2]} />
			</a>
		))}
	</div>
)

const Hero = ({ file, a, b, sub }: { file: string; a: string; b: string; sub: string }) => (
	<PageHeader
		file={file}
		title={
			<>
				{a} <em>{b}</em>
			</>
		}
		description={sub}
	/>
)

export function Contact({ lang }: { lang: 0 | 1 }) {
	const [copied, setCopied] = useState<'idle' | 'done' | 'failed'>('idle')
	const copyEmail = async () => {
		try {
			if (!navigator.clipboard?.writeText) throw new Error('Clipboard API unavailable')
			await navigator.clipboard.writeText('qwaq.dev@gmail.com')
			setCopied('done')
		} catch {
			setCopied('failed')
		}
	}
	const t = (en: string, ru: string) => (lang ? ru : en)
	return (
		<>
			<Hero
				file="contact_info.txt"
				a={t('Get in', 'Будем на')}
				b={t('Touch', 'связи')}
				sub={t(
					'Open to Go backend, Web3 infrastructure roles, and technical collaborations.',
					'Открыт к ролям Go backend и Web3-инфраструктуры и к совместным проектам.',
				)}
			/>
			<div className="grid two stretch">
				<section className="panel">
					<h2>Communications &amp; Directory</h2>
					<div className="body">
						<div className="box">
							<h3>Direct reach &amp; professional channels</h3>
							{contacts.map(([n, v, ic, href, act]) => (
								<div className="channel" key={n}>
									<span className="badge">
										<Glyph n={ic} />
									</span>
									<div>
										<b>{n}</b>
										<code>{v}</code>
									</div>
									{!ic && (
										<button className="btn mini" onClick={copyEmail}>
											{copied === 'done'
												? 'COPIED'
												: copied === 'failed'
													? 'COPY FAILED'
													: 'COPY'}
										</button>
									)}
									<a
										className={'btn mini' + (ic ? ' accent' : '')}
										href={href}
										target="_blank"
										rel="noreferrer"
									>
										{act}
									</a>
								</div>
							))}
						</div>
						<div className="box terminal-box">
							<h3>Availability &amp; preferences</h3>
							<div
								className="terminal-output"
								role="region"
								aria-label="Availability configuration"
							>
								<div>
									<span className="terminal-prompt">$</span> profile
									--availability
								</div>
								<div>
									<i className="terminal-ok" /> <b>STATUS</b>{' '}
									<span>OPEN_TO_OPPORTUNITIES</span>
								</div>
								<div>
									<i className="terminal-ok" /> <b>ENGAGEMENT</b>{' '}
									<span>FULL_TIME | CONTRACT | COLLABORATION</span>
								</div>
								<div>
									<i className="terminal-ok" /> <b>ROLE_FOCUS</b>{' '}
									<span>GO_BACKEND / DISTRIBUTED_SYSTEMS / WEB3_INFRA</span>
								</div>
								<div>
									<i className="terminal-ok" /> <b>LOCATION</b>{' '}
									<span>AKTOBE, KAZAKHSTAN</span>
								</div>
								<div>
									<i className="terminal-ok" /> <b>WORK_MODE</b>{' '}
									<span>REMOTE | RELOCATION</span>
								</div>
								<div>
									<i className="terminal-ok" /> <b>TIMEZONE</b>{' '}
									<span>UTC+5 (FLEXIBLE OVERLAP)</span>
								</div>
								<div className="terminal-cursor">$ _</div>
							</div>
						</div>
					</div>
				</section>
				<section className="panel">
					<h2>Workstation Telemetry &amp; Network</h2>
					<div className="body">
						<img className="art" src="./images/contact.jpg" alt="" />
						<div className="box">
							<h3>Routing map / network telemetry</h3>
							<img
								className="art"
								src="./images/map.jpg"
								alt="World map with routes from Aktobe"
							/>
						</div>
					</div>
				</section>
			</div>
		</>
	)
}

export function Projects({ lang }: { lang: 0 | 1 }) {
	const [cat, setCat] = useState('')
	const [q, setQ] = useState('')
	const t = (en: string, ru: string) => (lang ? ru : en)
	const categories = [
		{ id: '', label: t('All', 'Все'), ids: C.projects.map((p) => p.id) },
		{ id: 'web3', label: 'Web3 Infra', ids: ['vdi', 'audata'] },
		{ id: 'cross', label: 'Cross-Chain', ids: ['capebridge'] },
		{ id: 'backend', label: 'Go Backend', ids: ['utm'] },
		{ id: 'defi', label: 'DeFi & Payments', ids: ['tipjar', 'capsule'] },
	]
	const normalized = q.trim().toLowerCase()
	const active = categories.find((c) => c.id === cat) ?? categories[0]
	const list = C.projects.filter(
		(p) =>
			active.ids.includes(p.id) &&
			(p.name + ' ' + p.cat + ' ' + p.desc.join(' ') + ' ' + p.tags.join(' '))
				.toLowerCase()
				.includes(normalized),
	)
	const status: Record<string, string> = {
		vdi: t('Development / Testnet-oriented', 'Разработка / тестнет'),
		capebridge: 'Stacks BUILD Battle #2 // Multi-sig 2-of-3',
	}
	return (
		<>
			<Hero
				file="projects_archive.txt"
				a={lang ? 'Избранные' : 'Selected'}
				b={lang ? 'проекты' : 'Projects'}
				sub={
					lang
						? 'Web3-инфраструктура, распределённые Go-бэкенды и криптографические инструменты.'
						: 'Handcrafted Web3 infrastructure, distributed Go backends, and cryptographic tools.'
				}
			/>
			<section
				className="project-toolbar"
				aria-label={t('Project filters', 'Фильтры проектов')}
			>
				<div
					className="project-filters"
					role="group"
					aria-label={t('Filter by category', 'Фильтр по категории')}
				>
					{categories.map((c) => (
						<button
							key={c.id}
							type="button"
							className={'btn filter-btn' + (c.id === cat ? ' fill' : '')}
							aria-pressed={c.id === cat}
							onClick={() => setCat(c.id)}
						>
							{c.label}
						</button>
					))}
				</div>
				<label className="project-search">
					<span aria-hidden>⌕</span>
					<input
						aria-label={C.ui.search[lang]}
						placeholder={C.ui.search[lang]}
						value={q}
						onChange={(e) => setQ(e.target.value)}
					/>
					{q && (
						<button
							type="button"
							className="clear-search"
							onClick={() => setQ('')}
							aria-label={t('Clear search', 'Очистить поиск')}
						>
							×
						</button>
					)}
				</label>
			</section>
			<div className="project-results" aria-live="polite">
				{list.length === 0 ? (
					<section className="card empty-projects">
						<b>{t('No projects found', 'Проекты не найдены')}</b>
						<p>
							{t(
								'Try another search phrase or clear the selected filters.',
								'Измените запрос или сбросьте фильтры.',
							)}
						</p>
						<button
							className="btn"
							onClick={() => {
								setCat('')
								setQ('')
							}}
						>
							{t('Reset filters', 'Сбросить фильтры')}
						</button>
					</section>
				) : (
					<div className="plist">
						{list.map((p) => {
							const n = C.projects.indexOf(p),
								big = n < 2
							return (
								<article
									key={p.id}
									className={'card pc ' + (big ? 'big' : 'small')}
								>
									<div className="project-copy">
										<div className="project-kicker">
											<span>{String(n + 1).padStart(2, '0')} //</span>
											{status[p.id] && (
												<span className="project-status">
													◆ {status[p.id]}
												</span>
											)}
										</div>
										<h3>{p.name}</h3>
										<p>{p.desc[lang]}</p>
										<div className="row project-tags">
											{p.tags.map((x) => (
												<span className="tag" key={x}>
													{x}
												</span>
											))}
										</div>
										<div className="row project-actions">
											{p.site && (
												<a
													className="btn"
													href={p.site}
													target="_blank"
													rel="noreferrer"
												>
													{t('Website', 'Сайт')} →
												</a>
											)}
											<a
												className="btn fill"
												href={p.repo ?? C.links.github}
												target="_blank"
												rel="noreferrer"
											>
												{t('GitHub Repo', 'GitHub')} →
											</a>
											<a className="btn" href={`#/projects/${p.id}`}>
												{t(
													big ? 'View Details' : 'Open Demo',
													big ? 'Подробнее' : 'Открыть демо',
												)}
											</a>
										</div>
									</div>
									<img
										className="pc-art"
										src={`./images/${p.id}.jpg`}
										alt={`${p.name} project illustration`}
										loading="lazy"
									/>
								</article>
							)
						})}
					</div>
				)}
			</div>
		</>
	)
}

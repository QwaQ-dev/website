import {
	siGo,
	siPython,
	siPostgresql,
	siDocker,
	siTypescript,
	siReact,
	siNextdotjs,
} from 'simple-icons'
import * as C from '../../data/content'
type P = { lang: 0 | 1 }
const tr = (lang: 0 | 1) => (en: string, ru: string) => (lang ? ru : en)
const Tags = ({ list, cls = '' }: { list: string[]; cls?: string }) => (
	<div className={'row ' + cls}>
		{list.map((x) => (
			<span className="tag" key={x}>
				{x}
			</span>
		))}
	</div>
)

export function Home({ lang }: P) {
	const t = tr(lang)
	const featured = [
		{
			p: C.projects[0],
			short: 'VDI',
			d: 'vdi.jpg',
			tags: ['Go', 'Aztec', 'Noir', 'Poseidon2'],
		},
		{
			p: C.projects[1],
			short: 'CapeBridge',
			d: 'capebridge.jpg',
			tags: ['Go', 'Base', 'Stacks', 'USDC'],
		},
	]
	return (
		<div className="home">
			<section className="h-hero">
				<div className="h-copy">
					<code>&gt; hello_world.sh</code>
					<h1>Sheiko Egor</h1>
					<h2>
						Go Backend Engineer <span>/</span> Web3 Infrastructure
					</h2>
					<p>{C.ui.intro[lang]}</p>
					<Tags
						cls="dots"
						list={[
							t('3 Years Dev', '3 года разработки'),
							'Web3',
							'Distributed Systems',
							'Cryptography',
						]}
					/>
					<div className="row">
						<a className="btn fill big-btn" href="#/projects">
							{t('Explore Projects', 'Смотреть проекты')} →
						</a>
						<a className="btn big-btn" href={C.links.github}>
							{C.ui.gh[lang]}
						</a>
					</div>
				</div>
				<img src="./images/hero.jpg" alt="" />
			</section>

			<section className="band">
				<div className="band-head">
					<div>
						<small>{t('FEATURED PROJECTS', 'ИЗБРАННЫЕ ПРОЕКТЫ')}</small>
						<h2>
							Real-World
							<br />
							Infrastructure
						</h2>
					</div>
					<p>
						{t(
							'Two major projects showcasing blockchain infrastructure, consensus and verifiable data.',
							'Два крупных проекта: блокчейн-инфраструктура, консенсус и проверяемые данные.',
						)}
					</p>
				</div>
				<div className="grid two featured-grid">
					{featured.map((f, i) => (
						<article className="card feat" key={f.short}>
							<img
								className="feat-background"
								src={`./images/${f.d}`}
								alt=""
								aria-hidden="true"
							/>
							<div className="feat-top">
								<b>0{i + 1}</b> / {f.short}{' '}
								<span className="tag">● {C.ui.demo[lang]}</span>
							</div>
							<div className="feat-main">
								<div className="feat-copy">
									<h3>{f.p.name}</h3>
									<p>{f.p.desc[lang]}</p>
									<a className="btn" href={`#/projects/${f.p.id}`}>
										{t('Explore Project', 'Открыть проект')} →
									</a>
								</div>
							</div>
							<Tags list={f.tags} />
						</article>
					))}
				</div>
			</section>

			<section className="trio">
				<div className="t-about image-card">
					<div>
						<small>{t('ABOUT ME', 'ОБО МНЕ')}</small>
						<h3>Philosophy</h3>
						<p>
							{t(
								'Golang developer exploring decentralized systems from a cozy terminal.',
								'Golang-разработчик, изучаю децентрализованные системы из уютного терминала.',
							)}
						</p>
						<a href="#/about">{t('Learn more', 'Подробнее')} →</a>
					</div>
					<img className="card-background" src="./images/workspace.jpg" alt="" />
				</div>
				<div>
					<small>TECH STACK</small>
					<div className="stack">
						{[
							siGo,
							siPython,
							siPostgresql,
							siDocker,
							siTypescript,
							siReact,
							siNextdotjs,
						].map((i) => (
							<span key={i.title} title={i.title}>
								<svg viewBox="0 0 24 24">
									<path d={i.path} />
								</svg>
							</span>
						))}
						<span>
							<b>&lt;/&gt;</b>
						</span>
					</div>
					<a className="more" href="#/skills">
						{t('And more…', 'И другое…')}
					</a>
				</div>
				<div>
					<small>{t('EXPERIENCE', 'ОПЫТ')}</small>
					<ul className="tl">
						{C.experience.slice(0, 2).map(([d, n, x]) => (
							<li key={d}>
								<code>{d}</code>
								<b>{n[lang]}</b>
								<span>{x[lang]}</span>
							</li>
						))}
					</ul>
					<a href="#/experience">{t('View all experience', 'Весь опыт')} →</a>
				</div>
			</section>
		</div>
	)
}

export function About({ lang }: P) {
	const t = tr(lang)
	const rules = [
		[
			t('DETERMINISM & SIMPLICITY', 'ПРЕДСКАЗУЕМОСТЬ И ПРОСТОТА'),
			t(
				'Code should be boring, predictable, and tested. Minimal dependencies and strict error handling.',
				'Код должен быть скучным, предсказуемым и протестированным. Минимум зависимостей, строгая обработка ошибок.',
			),
		],
		[
			t('WEB3 INFRASTRUCTURE', 'WEB3-ИНФРАСТРУКТУРА'),
			t(
				'Relayers, indexers, and oracle systems must be as resilient as the chains they support.',
				'Релееры, индексеры и оракулы должны быть так же надёжны, как сети, которые они обслуживают.',
			),
		],
		[
			t('CONTINUOUS RESEARCH', 'ПОСТОЯННОЕ ИЗУЧЕНИЕ'),
			t(
				'ZK proofs (Noir), Poseidon2, Schnorr, and consensus mechanisms.',
				'ZK-доказательства (Noir), Poseidon2, Schnorr и механизмы консенсуса.',
			),
		],
	]
	return (
		<>
			<header className="head">
				<code>&gt; about_profile.txt</code>
				<h1>{t('About', 'Обо мне')}</h1>
				<p>
					{t(
						'Go backend engineer specializing in Web3 infrastructure, distributed systems, and real-time services.',
						'Go-бэкенд разработчик: Web3-инфраструктура, распределённые системы и real-time сервисы.',
					)}
				</p>
				<Tags
					cls="caps"
					list={[
						'Base: Aktobe, Kazakhstan',
						'Remote / relocation',
						'3.5 years dev / 3 Go',
						'Web3 infrastructure',
						'Distributed systems',
					]}
				/>
			</header>
			<div className="about">
				<section className="card">
					<small>ENGINEERING PROFILE &amp; WORKSPACE</small>
					<h2>Sheiko Egor - Go Backend Engineer</h2>
					<p>{C.about[0][1][lang]}</p>
					<hr />
					<small>WORK PHILOSOPHY &amp; TECHNICAL PRINCIPLES</small>
					{rules.map(([h, x], i) => (
						<div className="rule" key={h}>
							<small>
								0{i + 1} / {h}
							</small>
							<p>{x}</p>
						</div>
					))}
					<hr />
					<small>CURRENT FOCUS &amp; RESEARCH</small>
					<ul className="research-list">
						{C.research.map((topic) => (
							<li key={topic[0]}>{topic[lang]}</li>
						))}
					</ul>
				</section>
				<aside>
					<section className="card">
						<small>WORKSTATION ENVIRONMENT</small>
						<img className="art" src="./images/about.jpg" alt="" />
					</section>
					<section className="card">
						<small>EDUCATION</small>
						<h3>{t('College, 4th year', 'Колледж, 4 курс')}</h3>
						<p>Aktobe, Kazakhstan</p>
						<div className="about-meta">
							{t('Current formal education', 'Текущее образование')}
						</div>
					</section>
					<section className="card">
						<small>CERTIFICATIONS &amp; TRAINING</small>
						<h3>Yandex - Go development course</h3>
						<p>{t('Completed', 'Завершён')}</p>
						<span className="tag">GO / YANDEX</span>
						<hr />
						<h3>Cisco Support Technician Networking</h3>
						<span className="tag">CISCO</span>
					</section>
				</aside>
			</div>
			<div className="status">
				<code>
					STATUS: ACTIVE // OPEN TO GO BACKEND &amp; WEB3 ROLES // REMOTE OR RELOCATION
				</code>
				<a className="btn" href="#/contact">
					{C.ui.touch[lang]} →
				</a>
			</div>
		</>
	)
}

export function NotFound({ lang }: P) {
	return (
		<section className="nf">
			<div className="nf-bar">&gt; err_404_route_not_found.log</div>
			<div className="nf-body">
				<code className="nf-meta">
					[ STATUS: <b>404_NOT_FOUND</b> ] [ SERVICE: <b>ROUTER_V1</b> ]
				</code>
				<strong>404</strong>
				<code>ERROR: ROUTE NOT FOUND // REQUESTED RESOURCE UNREACHABLE</code>
				<img className="art" src="./images/404.jpg" alt="" />
				<pre>{`> GET ${location.hash || '/'} HTTP/1.1\n> [!] ERROR 404: ${C.ui.notFound[lang]}`}</pre>
				<div className="row">
					<a className="btn fill" href="#/">
						{C.ui.home[lang]} →
					</a>
					<a className="btn" href="#/projects">
						{C.nav[1][1][lang]}
					</a>
				</div>
				<pre>&gt; cd /home_directory</pre>
			</div>
		</section>
	)
}

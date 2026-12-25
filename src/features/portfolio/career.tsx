import { useState } from 'react'
import { SkillList } from './pages'

type P = { lang: 0 | 1 }
type L = [string, string]
type Project = { name: L; description: L }
type Role = {
	date: string
	cat: string
	title: L
	sub: L
	repository?: string
	points: L[]
	projects: Project[]
	tags: string
}
type IndependentProject = Project & { context: L; tags: string[] }

const roles: Role[] = [
	{
		date: '2024 - Present',
		cat: 'web3',
		title: ['Web3 Development', 'Web3-разработка'],
		sub: ['Web3 Infrastructure', 'Web3-инфраструктура'],
		repository: 'https://github.com/cape4labs',
		tags: 'Go,TypeScript,Stacks,Base,Web3,FHE',
		points: [
			[
				'Developing backend services and integrations for Web3 products.',
				'Разработка backend-сервисов и интеграций для Web3-продуктов.',
			],
			[
				'Developing and maintaining the backend of a mobile crypto wallet (Sunflower Wallet) in Go.',
				'Разработка и поддержка бэкенда мобильного криптокошелька (Sunflower Wallet) на Go.',
			],
			[
				'Designing and implementing REST APIs, integrating with blockchain infrastructure.',
				'Проектирование REST API и интеграция с блокчейн-инфраструктурой.',
			],
		],
		projects: [
			{
				name: ['Sunflower Wallet', 'Sunflower Wallet'],
				description: [
					'Mobile crypto wallet on Stacks (Go / TypeScript).',
					'Мобильный криптокошелёк на Stacks (Go / TypeScript).',
				],
			},
			{
				name: ['CapeBridge', 'CapeBridge'],
				description: [
					'Federated cross-chain bridge between Stacks and Base.',
					'Федеративный кроссчейн-мост между Stacks и Base.',
				],
			},
			{
				name: ['audata.space', 'audata.space'],
				description: [
					'Voice data monetization platform on VANA.',
					'Платформа монетизации голосовых данных на VANA.',
				],
			},
			{
				name: ['ZAMA Web3 Integration', 'Интеграция ZAMA в Web3'],
				description: [
					'FHE-based user verification and encrypted data flows.',
					'Верификация пользователей и шифрование данных с помощью FHE.',
				],
			},
		],
	},
	{
		date: '2025',
		cat: 'ecoton',
		title: ['Backend Developer', 'Backend-разработчик'],
		sub: ['Ecoton • Early to late 2025', 'Ecoton • начало -конец 2025'],
		tags: 'Go,Bitrix24 API,Claude API,WhatsApp,Telegram',
		points: [
			[
				'Built a bot for processing client requests outside business hours.',
				'Разработал бота для обработки клиентских заявок в нерабочее время.',
			],
			[
				'Integrated WhatsApp and Telegram conversations with Bitrix24 Open Lines.',
				'Интегрировал переписки из WhatsApp и Telegram с Bitrix24 Open Lines.',
			],
			[
				'Added client data extraction and automatic commercial proposal generation using Claude API.',
				'Добавил извлечение данных клиента и автоматическую подготовку коммерческих предложений через Claude API.',
			],
		],
		projects: [
			{
				name: ['Ecoton Bot', 'Ecoton Bot'],
				description: [
					'Bitrix24 integration with LLM-based data extraction and scripted fallback.',
					'Интеграция с Bitrix24, извлечение данных через LLM и сценарный fallback.',
				],
			},
		],
	},
	{
		date: '2024 - 2025',
		cat: 'junior',
		title: ['Junior+ Backend Developer', 'Junior+ Backend Developer'],
		sub: ['Eurasian Foods Corporation', 'Eurasian Foods Corporation'],
		tags: 'Go,FFmpeg,Fiber,REST API',
		points: [
			[
				'Developed and maintained software projects for Eurasian Foods Corporation.',
				'Разрабатывал и поддерживал проекты для Eurasian Foods Corporation.',
			],
		],
		projects: [
			{
				name: ['Golang Archive API', 'Golang Archive API'],
				description: [
					'REST API for media uploads, FFmpeg compression, and ZIP archiving.',
					'REST API для загрузки медиа, сжатия через FFmpeg и создания ZIP-архивов.',
				],
			},
		],
	},
	{
		date: '2023 - 2024',
		cat: 'first-steps',
		title: ['First Steps', 'Первые шаги'],
		sub: ['Started learning programming', 'Начало изучения программирования'],
		tags: 'Programming fundamentals',
		points: [
			[
				'Started learning programming and building a foundation in software development.',
				'Начал изучать программирование и осваивать основы разработки.',
			],
		],
		projects: [],
	},
]

const independentProjects: IndependentProject[] = [
	{
		name: ['UTM System', 'UTM System'],
		context: ['Decentraton Hackathon • 4th place', 'Хакатон Decentraton • 4-е место'],
		description: [
			'Drone flight management platform with mission tracking, restricted zones, and weather checks.',
			'Платформа управления полётами дронов с отслеживанием миссий, запретными зонами и проверкой погоды.',
		],
		tags: ['Go', 'Fiber', 'PostgreSQL', 'Leaflet'],
	},
	{
		name: ['birlikbala.kz', 'birlikbala.kz'],
		context: ['Client project', 'Клиентский проект'],
		description: [
			'Go backend, Nginx and SSL configuration, production deployment, and support.',
			'Go-бэкенд, настройка Nginx и SSL, production-деплой и поддержка.',
		],
		tags: ['Go', 'Nginx', 'SSL'],
	},
	{
		name: ['Telegram AI Bot', 'Telegram AI Bot'],
		context: ['NIS Hackathon • 1st place', 'Хакатон NIS • 1-е место'],
		description: [
			'AI responder with photo analysis and an admin panel.',
			'AI-бот с анализом фотографий и панелью администратора.',
		],
		tags: ['Node.js', 'AI'],
	},
]

export function Experience({ lang }: P) {
	const [cat, setCat] = useState('')
	const [rev, setRev] = useState(false)
	const t = (en: string, ru: string) => (lang ? ru : en)
	const list = roles.filter((r) => !cat || r.cat === cat)
	const showIndependentProjects = !cat || cat === 'independent'
	if (rev) list.reverse()
	return (
		<>
			<header className="head bar">
				<div>
					<code>&gt; experience_log.txt</code>
					<h1>{t('Experience', 'Опыт')}</h1>
					<p>
						{t(
							'3+ years architecting backend systems, blockchain indexers, event relayers, and decentralized infrastructure.',
							'3+ года: бэкенд-системы, блокчейн-индексеры, релееры и децентрализованная инфраструктура.',
						)}
					</p>
				</div>
				<span className="tag total">TOTAL: 7+ SHIPPED PROJECTS</span>
			</header>
			<div className="row">
				{[
					['', t('All', 'Все')],
					['web3', t('Web3 development', 'Web3-разработка')],
					['ecoton', 'Ecoton'],
					['junior', 'Junior+ / EurasianFoodsCorp'],
					['first-steps', t('First Steps', 'Первые шаги')],
					['independent', t('Independent projects', 'Отдельные проекты')],
				].map(([k, n]) => (
					<button
						key={k}
						className={'btn' + (k === cat ? ' fill' : '')}
						onClick={() => setCat(k)}
					>
						{n}
					</button>
				))}
				<button className="btn sort" onClick={() => setRev(!rev)}>
					SORT: CHRONOLOGICAL {rev ? '▲' : '▼'}
				</button>
			</div>
			{list.map((r) => (
				<article className="job" key={r.cat}>
					<div className="when">
						<span className="tag">{r.date}</span>
					</div>
					<div className="card">
						<div className="job-top">
							<h3>{r.title[lang]}</h3>
							<span className="date">{r.date}</span>
						</div>
						<small>{r.sub[lang]}</small>
						{r.repository && (
							<a
								className="job-repository"
								href={r.repository}
								target="_blank"
								rel="noreferrer"
							>
								{t('Cape4Labs on GitHub', 'Cape4Labs на GitHub')} →
							</a>
						)}
						<ul>
							{r.points.map((p) => (
								<li key={p[0]}>{p[lang]}</li>
							))}
						</ul>
						{r.projects.length > 0 && (
							<div className="job-projects">
								<small>{t('RELATED PROJECTS', 'СВЯЗАННЫЕ ПРОЕКТЫ')}</small>
								<ul>
									{r.projects.map((project) => (
										<li key={project.name[0]}>
											<b>{project.name[lang]}</b> - {project.description[lang]}
										</li>
									))}
								</ul>
							</div>
						)}
						<div className="row">
							{r.tags.split(',').map((x) => (
								<span className="tag" key={x}>
									{x}
								</span>
							))}
						</div>
					</div>
				</article>
			))}
			{showIndependentProjects && (
				<section className="independent-projects">
					<h2>{t('Independent & Hackathon Projects', 'Клиентские и хакатон-проекты')}</h2>
					<div className="grid three">
						{independentProjects.map((project) => (
							<article className="card independent-project" key={project.name[0]}>
								<small>{project.context[lang]}</small>
								<h3>{project.name[lang]}</h3>
								<p>{project.description[lang]}</p>
								<div className="row">
									{project.tags.map((tag) => (
										<span className="tag" key={tag}>
											{tag}
										</span>
									))}
								</div>
							</article>
						))}
					</div>
				</section>
			)}
			<div className="grid two edu">
				<section className="card">
					<h3>{t('EDUCATION', 'ОБРАЗОВАНИЕ')}</h3>
					<b>{t('College Education, 4th Year', 'Колледж, 4 курс')}</b>
					<p>Aktobe, Kazakhstan</p>
				</section>
				<section className="card">
					<h3>{t('CERTIFICATIONS & RECOGNITION', 'СЕРТИФИКАТЫ И НАГРАДЫ')}</h3>
					<ul>
						<li>Yandex - Go development course ({t('completed', 'завершён')})</li>
						<li>Cisco Support Technician Networking</li>
						<li>NIS Hackathon - {t('1st place', '1 место')}</li>
					</ul>
				</section>
			</div>
		</>
	)
}

const groups: { img: string; title: L; text: L; tags: string }[] = [
	{
		img: 'backend',
		title: ['Backend Engineering', 'Бэкенд-разработка'],
		text: [
			'High-concurrency services, robust distributed APIs, data access, testing, and maintainable service boundaries.',
			'Конкурентные сервисы, распределённые API, доступ к данным, тестирование и поддерживаемые границы сервисов.',
		],
		tags: 'Go,REST API,Fiber,Chi,PostgreSQL,Redis,SQL,Concurrency,Goroutines,Channels,Context,Interfaces,Error Handling,Testing,Microservices,Clean Architecture,SSE',
	},
	{
		img: 'web3',
		title: ['Blockchain & Web3', 'Блокчейн и Web3'],
		text: [
			'Smart-contract integrations, event-driven services, chain data indexing, relayers, signatures and privacy-preserving application flows.',
			'Интеграции со смарт-контрактами, событийные сервисы, индексация данных сетей, релееры, подписи и приватные сценарии приложений.',
		],
		tags: 'Stacks,Base,Aztec,Solidity,Noir,Foundry,wagmi,viem,Event indexing,Relayer services',
	},
	{
		img: 'devops',
		title: ['Infrastructure & DevOps', 'Инфраструктура и DevOps'],
		text: [
			'Containerized services, reverse proxies, TLS, Linux server operations and repeatable deployments.',
			'Контейнеризация сервисов, reverse proxy, TLS, администрирование Linux-серверов и воспроизводимый деплой.',
		],
		tags: 'Docker,Docker Compose,Nginx,SSL,Git',
	},
	{
		img: 'frontend',
		title: ['Frontend', 'Фронтенд'],
		text: [
			'Typed frontend applications, wallet-connected interfaces, reusable components, responsive layouts and API integration.',
			'Типизированные frontend-приложения, интерфейсы с подключением кошелька, переиспользуемые компоненты, адаптивная вёрстка и интеграция API.',
		],
		tags: 'TypeScript,JavaScript,React,Next.js,Vite,Svelte,React Native',
	},
	{
		img: 'ai',
		title: ['AI & Integrations', 'AI и интеграции'],
		text: [
			'LLM-powered workflows, structured extraction, external service orchestration, fallback handling and privacy-focused tooling.',
			'LLM-сценарии, структурированное извлечение данных, оркестрация внешних сервисов, fallback-обработка и инструменты приватности.',
		],
		tags: 'Gemini API,Claude API,LLM integrations,Python,ZAMA FHE,Swagger,Postman',
	},
]

export function Skills({ lang }: P) {
	const t = (en: string, ru: string) => (lang ? ru : en)
	const total = groups.reduce((n, g) => n + g.tags.split(',').length, 0)
	return (
		<>
			<header className="head bar">
				<div>
					<code>&gt; tech_stack.txt</code>
					<h1>
						{t('Technical', 'Технический')} <em>{t('Stack', 'стек')}</em>
					</h1>
					<p>
						{t(
							'Core technologies across backend systems, Web3 infrastructure, and DevOps.',
							'Основные технологии: бэкенд, Web3-инфраструктура и DevOps.',
						)}
					</p>
				</div>
				<span className="tag total">● 5 CORE DOMAINS // {total} TECHNOLOGIES</span>
			</header>
			<div className="skills">
				{groups.map((g) => (
					<section className="card sk image-card" key={g.img}>
						<img className="card-background" src={`./images/${g.img}.jpg`} alt="" />
						<div className="sk-top">
							<div>
								<h2>{g.title[lang]}</h2>
								<p>{g.text[lang]}</p>
							</div>
						</div>
						<SkillList list={g.tags.split(',')} />
					</section>
				))}
			</div>
			<section className="card learning-card">
				<div>
					<code>&gt; professional_development.log</code>
					<h2>{t('Training & continuous learning', 'Обучение и развитие')}</h2>
					<p>
						{t(
							'Completed a Yandex Go development course. I continue to deepen practical knowledge through backend projects, distributed systems work and hands-on Web3 infrastructure research.',
							'Завершил курс Яндекса по Go-разработке. Продолжаю углублять практические знания через backend-проекты, работу с распределёнными системами и исследование Web3-инфраструктуры.',
						)}
					</p>
				</div>
				<div className="learning-entry">
					<span className="tag">COMPLETED</span>
					<b>Yandex - Go development course</b>
					<small>{t('Go programming · completed', 'Разработка на Go · завершён')}</small>
				</div>
			</section>
			<div className="status">
				<code>
					//{' '}
					{t(
						'Currently researching: Zero-Knowledge Proofs',
						'Сейчас изучаю: Zero-Knowledge Proofs',
					)}
				</code>
				<a className="btn fill" href="#/projects">
					{t('View Projects Built with These', 'Проекты на этом стеке')} →
				</a>
			</div>
		</>
	)
}

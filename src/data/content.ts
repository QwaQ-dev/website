// Весь текст сайта здесь. L('english','русский')
export type L = [string, string]
const L = (en: string, ru = en): L => [en, ru]

export const links = {
	github: 'https://github.com/QwaQ-dev',
	telegram: 'https://t.me/qwaq_dev',
	email: 'mailto:qwaq.dev@gmail.com',
	x: 'https://x.com/qwaq_dev',
	linkedin: 'https://www.linkedin.com/in/yegor-sheiko-2ab09636b/',
	cv: './cv_en.docx',
}
export const nav: [string, L][] = [
	['', L('Home', 'Главная')],
	['projects', L('Projects', 'Проекты')],
	['experience', L('Experience', 'Опыт')],
	['skills', L('Skills', 'Навыки')],
	['about', L('About', 'Обо мне')],
	['contact', L('Contact', 'Контакты')],
]
export const ui = {
	cv: L('Download CV', 'Скачать CV'),
	role: L('Go Backend Engineer / Web3 Infrastructure'),
	intro: L(
		'Building scalable systems, integrating blockchain and AI, and exploring the edge of Web3.',
		'Строю масштабируемые системы, интеграции с блокчейном и AI, изучаю передовой край Web3.',
	),
	explore: L('Explore projects', 'Смотреть проекты'),
	gh: L('View GitHub', 'Открыть GitHub'),
	demo: L('Interactive demo', 'Интерактивное демо'),
	featured: L('Real-world infrastructure', 'Реальная инфраструктура'),
	touch: L('Get in touch', 'Связаться'),
	run: L('Run simulation', 'Запустить симуляцию'),
	reset: L('Reset', 'Сбросить'),
	speed: L('Step delay', 'Задержка шага'),
	sim: L(
		'Simulation only. No real transactions or funds.',
		'Только симуляция. Без реальных транзакций и средств.',
	),
	ok: L('Completed', 'Выполнено'),
	fail: L('Stopped: not enough confirmations', 'Остановлено: не хватает подтверждений'),
	log: L('Event log', 'Журнал событий'),
	code: L('Code sketch (illustrative)', 'Набросок кода (иллюстрация)'),
	notFound: L('This route does not exist.', 'Такой страницы нет.'),
	home: L('Return home', 'На главную'),
	search: L('Find project…', 'Найти проект…'),
	all: L('All', 'Все'),
}

export type Project = {
	id: string
	name: string
	cat: string
	desc: L
	tags: string[]
	repo?: string
	site?: string
	input: L
	value: string
	checks: string[]
	need: number
	steps: string[]
	code: string
}
export const projects: Project[] = [
	{
		id: 'vdi',
		name: 'Verifiable Data Infrastructure',
		cat: 'Web3',
		repo: 'https://github.com/qwaq-dev/vdi_aztec',
		site: 'https://vdi-aztec.go.altare.global/',
		tags: ['Go', 'Aztec', 'Noir', 'Poseidon2', 'Schnorr'],
		desc: L(
			'Oracle and attestation system bringing off-chain data into Aztec contracts. In development.',
			'Оракул и аттестации: off-chain данные в контрактах Aztec. В разработке.',
		),
		input: L('ETH/USD price'),
		value: '3482.10',
		checks: ['Operator 01', 'Operator 02', 'Operator 03', 'Operator 04', 'Operator 05'],
		need: 3,
		steps: [
			'Fetch data',
			'Poseidon2 hash',
			'Schnorr signatures',
			'Quorum 3/5',
			'Noir proof',
			'Verify on Aztec',
		],
		code: 'assert(valid_signatures >= threshold);',
	},
	{
		id: 'capebridge',
		name: 'CapeBridge',
		cat: 'Cross-chain',
		tags: ['Go', 'Next.js', 'Stacks', 'Base', 'PostgreSQL'],
		repo: 'https://github.com/cape4labs/capebridge',
		desc: L(
			'USDC bridge between Base and Stacks with 2-of-3 federated consensus. Hackathon testnet build.',
			'USDC-мост между Base и Stacks с консенсусом 2 из 3. Тестнет, хакатон.',
		),
		input: L('Amount, USDC', 'Сумма, USDC'),
		value: '100',
		checks: ['Node 01', 'Node 02', 'Node 03'],
		need: 2,
		steps: [
			'Deposit on Base',
			'Event indexed',
			'Nodes verify',
			'Quorum 2/3',
			'Release on Stacks',
			'Finalized',
		],
		code: 'if confirmations >= 2 {\n    return relayer.Release(ctx, deposit)\n}',
	},
	{
		id: 'tipjar',
		name: 'TipJar',
		cat: 'DeFi',
		tags: ['Solidity', 'React', 'wagmi', 'Foundry'],
		repo: 'https://github.com/QwaQ-dev/tipjar',
		site: 'https://tipjar-one-beryl.vercel.app',
		desc: L(
			'Non-custodial USDC tips that go directly to the owner, totals tracked onchain.',
			'Некастодиальные USDC-чаевые напрямую владельцу, суммы учитываются ончейн.',
		),
		input: L('Tip, USDC', 'Чаевые, USDC'),
		value: '10',
		checks: ['Wallet connected', 'Jar exists', 'USDC allowance'],
		need: 3,
		steps: ['Validate amount', 'Check jar', 'safeTransferFrom', 'TipReceived'],
		code: 'usdc.safeTransferFrom(msg.sender, owner, amount);',
	},
	{
		id: 'capsule',
		name: 'Capsule',
		cat: 'DeFi',
		tags: ['React', 'Vite', 'wagmi', 'viem'],
		repo: 'https://github.com/QwaQ-dev/capsule',
		site: 'https://capsule-enter.space',
		desc: L(
			'Lock, vest and burn interface for ERC-20 tokens and ERC-721 NFTs.',
			'Интерфейс lock, vest и burn для ERC-20 и ERC-721.',
		),
		input: L('Tokens to lock', 'Токенов заблокировать'),
		value: '25000',
		checks: ['Wallet connected', 'Token approved', 'Valid beneficiary'],
		need: 3,
		steps: ['Check allowance', 'Send lock call', 'Confirm on testnet', 'Lock active'],
		code: 'await writeContract({ functionName: "lock", args })',
	},
	{
		id: 'utm',
		name: 'UTM System',
		cat: 'Go Backend',
		repo: 'https://github.com/nxbodyevzncvre/decenthack',
		tags: ['Go', 'Fiber', 'PostgreSQL', 'Leaflet'],
		desc: L(
			'Drone flight management: operators, missions, restricted zones, weather.',
			'Управление полётами дронов: операторы, миссии, запретные зоны, погода.',
		),
		input: L('Altitude, m', 'Высота, м'),
		value: '120',
		checks: ['JWT auth', 'Weather OK', 'Geofence clear'],
		need: 3,
		steps: [
			'Load mission',
			'Check weather',
			'Check zones',
			'Approve flight',
			'Track telemetry',
		],
		code: 'missions := app.Group("/api/missions", auth)',
	},
	{
		id: 'audata',
		name: 'Voice Data Platform',
		cat: 'Web3',
		tags: ['Python', 'Next.js', 'VANA'],
		repo: 'https://github.com/cape4labs/audatadao_dlp_ui',
		desc: L(
			'Monetizing voice data through blockchain with proof of contribution.',
			'Монетизация голосовых данных через блокчейн с proof of contribution.',
		),
		input: L('File name', 'Имя файла'),
		value: 'sample.ogg',
		checks: ['Wallet connected', 'Valid .ogg file'],
		need: 2,
		steps: ['Upload', 'Validate', 'Proof of contribution', 'Record on VANA'],
		code: 'score = proof_of_contribution(audio)',
	},
]

export const experience: [string, L, L][] = [
	[
		'2025 - now',
		L('Web3 Development', 'Web3-разработка'),
		L(
			'Sunflower Wallet, CapeBridge, audata.space, and ZAMA FHE.',
			'Sunflower Wallet, CapeBridge, audata.space и ZAMA FHE.',
		),
	],
	[
		'2025',
		L('Ecoton - Backend Developer', 'Ecoton - Backend-разработчик'),
		L(
			'Ecoton Bot with Bitrix24 Open Lines and Claude API.',
			'Бот Ecoton с Bitrix24 Open Lines и Claude API.',
		),
	],
	[
		'2024 - 2025',
		L('Junior+ Backend Developer'),
		L(
			'Eurasian Foods Corporation projects, including the Golang Archive API.',
			'Проекты Eurasian Foods Corporation, включая Golang Archive API.',
		),
	],
	[
		'2023 - 2024',
		L('First Steps', 'Первые шаги'),
		L(
			'Started learning programming and building a foundation in software development.',
			'Начал изучать программирование и осваивать основы разработки.',
		),
	],
]
export const skills: [string, L, string][] = [
	[
		'backend',
		L('Backend engineering', 'Бэкенд'),
		'Go, Fiber, Chi, REST API, PostgreSQL, Concurrency, Microservices, Clean Architecture, NodeJS, Express',
	],
	[
		'web3',
		L('Blockchain & Web3', 'Блокчейн и Web3'),
		'Stacks, Base, Aztec, Solidity, Noir, Foundry, wagmi, viem',
	],
	['devops', L('Infrastructure', 'Инфраструктура'), 'Docker, Docker Compose, Nginx, SSL, Git'],
	[
		'frontend',
		L('Frontend', 'Фронтенд'),
		'TypeScript, JavaScript, React, Next.js, React Native, Svelte, Vite',
	],
	[
		'ai',
		L('AI & integrations', 'AI и интеграции'),
		'Gemini API, Claude API, ZAMA FHE, Swagger, Postman, Python',
	],
]
export const about: [L, L][] = [
	[
		L('Go backend engineer', 'Go-бэкенд разработчик'),
		L(
			'3 years of commercial development, 2 of them with Go. Full cycle: architecture, deployment, production support.',
			'3 года коммерческой разработки, из них 2 на Go. Полный цикл: архитектура, деплой, поддержка.',
		),
	],
	[
		L('Web3 infrastructure', 'Web3-инфраструктура'),
		L(
			'Indexers, relayers, oracles and wallet backends.',
			'Индексеры, релееры, оракулы и бэкенды кошельков.',
		),
	],
]
export const research: L[] = [
	L('Zero-knowledge proofs (Noir)', 'Доказательства с нулевым разглашением (Noir)'),
	L('Post Quantum encryption', 'Пост-квантовое шифрование'),
	L('Cryptography', 'Криптография'),
	L('Math', 'Математика'),
	L('Distributed Systems', 'Распределенные системы'),
	L('Aztec Network', 'Aztec Network'),
]

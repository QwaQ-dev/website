import { useEffect, useState } from 'react'

import { Architecture, PageHeader, StatusPill, Terminal } from '../../components'
import { useTimerSequence } from '../../hooks/useTimerSequence'
const stages = [
	['LOCAL FILE', 'Audio file selected in the browser'],
	['VALIDATION', 'Format, size and consent checks'],
	['CONTRIBUTION PROOF', 'Demo proof-of-contribution step'],
	['VANA RECORD', 'Simulated contribution record'],
]

export function Audata({ lang }: { lang: 0 | 1 }) {
	const t = (en: string, ru: string) => (lang ? ru : en)
	const [file, setFile] = useState<File | null>(null)
	const [audioUrl, setAudioUrl] = useState('')
	const [duration, setDuration] = useState(0)
	const [consent, setConsent] = useState(false)
	const [wallet, setWallet] = useState(false)
	const [step, setStep] = useState(-1)
	const [state, setState] = useState<'idle' | 'running' | 'success' | 'error'>('idle')
	const [log, setLog] = useState<string[]>([])
	const [receipt, setReceipt] = useState('-')
	const { schedule, clear } = useTimerSequence()
	const maxBytes = 25 * 1024 * 1024
	const extOk = !!file && /\.(ogg|oga|mp3|wav|m4a|webm|flac)$/i.test(file.name)
	const typeOk = !!file && (!file.type || file.type.startsWith('audio/'))
	const fileOk = !!file && extOk && typeOk && file.size > 0 && file.size <= maxBytes
	const ready = fileOk && consent && wallet

	useEffect(() => {
		if (!file) {
			setAudioUrl('')
			setDuration(0)
			return
		}
		const url = URL.createObjectURL(file)
		setAudioUrl(url)
		return () => URL.revokeObjectURL(url)
	}, [file])

	const add = (message: string) =>
		setLog((lines) => [...lines, `[${new Date().toLocaleTimeString('en-GB')}] ${message}`])
	const reset = () => {
		clear()
		setStep(-1)
		setState('idle')
		setLog([])
		setReceipt('-')
	}
	const chooseFile = (next: File | null) => {
		reset()
		setFile(next)
	}
	const run = () => {
		reset()
		if (!ready || !file) return
		setState('running')
		const sequence = [
			`LOCAL: selected ${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)`,
			`VALIDATION: audio format accepted${duration ? `, duration ${duration.toFixed(1)}s` : ''}`,
			'PROOF: contribution proof generated (simulated)',
			'VANA: contribution record submitted (simulated)',
		]
		sequence.forEach((line, index) => {
			schedule(index * 850, () => {
				setStep(index)
				add(line)
				if (index === sequence.length - 1) {
					const id = `AUD-${Math.random().toString(36).slice(2, 10).toUpperCase()}`
					setReceipt(id)
					setState('success')
					add(`RECEIPT: ${id}`)
				}
			})
		})
	}
	const formatDuration = (seconds: number) => {
		if (!Number.isFinite(seconds)) return '-'
		const m = Math.floor(seconds / 60)
		return `${m}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`
	}

	return (
		<>
			<PageHeader
				file="projects / audata_voice_data.sh"
				title="06 / Audata - Voice Data Contribution"
				description={t(
					'A voice-data contribution flow with local audio validation, proof-of-contribution stages and a simulated VANA record.',
					'Сценарий внесения голосовых данных: локальная проверка аудио, этапы proof-of-contribution и симуляция записи в VANA.',
				)}
				meta={
					<>
						{['Voice data', 'Proof of contribution', 'VANA', 'Audio pipeline'].map(
							(x) => (
								<span className="tag" key={x}>
									{x}
								</span>
							),
						)}
						<a
							className="repo"
							href="https://github.com/cape4labs/audatadao_dlp_ui"
							target="_blank"
							rel="noreferrer"
						>
							[ GitHub ]
						</a>
					</>
				}
			/>

			<section className="win audata-flow">
				<h4>{t('Contribution pipeline', 'Пайплайн вклада')}</h4>
				<div className="flow">
					{stages.map(([name, detail], i) => (
						<div key={name} className={i === step ? 'lit' : ''}>
							<span>0{i + 1}</span>
							<b>{name}</b>
							<code>{detail}</code>
						</div>
					))}
				</div>
			</section>

			<section className="win">
				<h4>{t('Platform architecture', 'Архитектура платформы')}</h4>
				<Architecture
					title="Voice contribution and provenance flow"
					summary="Audata is presented as a contribution workflow for voice data. The browser validates the selected recording and contributor consent, then the conceptual platform pipeline evaluates contribution eligibility, creates a proof-of-contribution artifact and records contribution metadata in the VANA ecosystem. The current portfolio demo simulates the final stages locally."
					layers={[
						{
							name: 'Contributor interface',
							role: 'File selection and consent',
							detail: 'The browser accepts an audio file, checks its extension, MIME type and size, and captures the contributor’s explicit permission to submit the recording.',
						},
						{
							name: 'Local validation',
							role: 'Input quality gate',
							detail: 'Rejects empty, unsupported or oversized files before any contribution flow can proceed. The current demo keeps the file in the browser session.',
						},
						{
							name: 'Contribution processing',
							role: 'Eligibility and proof stage',
							detail: 'A production pipeline would apply the platform’s contribution rules and derive a verifiable proof or score tied to the accepted contribution.',
						},
						{
							name: 'Wallet identity',
							role: 'Contributor attribution',
							detail: 'A connected wallet provides the identity context used to associate the contribution and its receipt with the contributor.',
						},
						{
							name: 'VANA data layer',
							role: 'Contribution record',
							detail: 'The final integration records contribution metadata and provenance in the VANA ecosystem; the portfolio implementation currently represents this as a simulated stage.',
						},
						{
							name: 'Receipt and audit trail',
							role: 'User-visible result',
							detail: 'A receipt reference and execution log make the contribution lifecycle inspectable without presenting a local demo identifier as a real transaction hash.',
						},
					]}
					decisions={[
						'Validate files locally before enabling contribution actions.',
						'Require explicit rights and permission confirmation.',
						'Separate contributor identity from the raw audio payload.',
						'Never label a local simulation receipt as an on-chain transaction.',
					]}
				/>
			</section>

			<div className="grid two audata-grid">
				<section className="win">
					<h4>{t('Contribution setup', 'Настройка вклада')}</h4>
					<div className="ctl">
						<h5>01 / {t('Select voice recording', 'Выберите аудиозапись')}</h5>
						<label className="upload-zone">
							<input
								type="file"
								accept="audio/*,.ogg,.oga,.mp3,.wav,.m4a,.webm,.flac"
								disabled={state === 'running'}
								onChange={(e) => chooseFile(e.target.files?.[0] ?? null)}
							/>
							<b>
								{file ? file.name : t('Choose an audio file', 'Выбрать аудиофайл')}
							</b>
							<small>
								{t(
									'OGG, MP3, WAV, M4A, WebM or FLAC · up to 25 MB',
									'OGG, MP3, WAV, M4A, WebM или FLAC · до 25 МБ',
								)}
							</small>
						</label>
						{file && (
							<div className="kv" aria-live="polite">
								<code>FILE: {file.name}</code>
								<code>SIZE: {(file.size / 1024 / 1024).toFixed(2)} MB</code>
								<code>DURATION: {formatDuration(duration)}</code>
								<span className={fileOk ? 'ok' : 'no'}>
									{fileOk
										? 'LOCAL VALIDATION: PASSED'
										: 'LOCAL VALIDATION: FAILED'}
								</span>
								{audioUrl && (
									<audio
										controls
										preload="metadata"
										src={audioUrl}
										onLoadedMetadata={(e) =>
											setDuration(e.currentTarget.duration)
										}
									/>
								)}
							</div>
						)}
						<h5>02 / {t('Contribution consent', 'Согласие на вклад')}</h5>
						<label className="chk">
							<input
								type="checkbox"
								checked={consent}
								disabled={state === 'running'}
								onChange={(e) => {
									reset()
									setConsent(e.target.checked)
								}}
							/>
							{t(
								'I confirm I have the rights and permission to contribute this recording.',
								'Подтверждаю, что имею права и разрешение на передачу этой записи.',
							)}
						</label>
						<h5>03 / {t('Contributor wallet', 'Кошелёк участника')}</h5>
						<div className="wallet-row">
							<code>
								{wallet ? '0x71C7…A42F · DEMO WALLET' : 'WALLET NOT CONNECTED'}
							</code>
							<button
								className={'btn' + (wallet ? ' fill' : '')}
								disabled={state === 'running'}
								onClick={() => {
									reset()
									setWallet((v) => !v)
								}}
							>
								{wallet
									? t('Disconnect demo wallet', 'Отключить демо-кошелёк')
									: t('Connect demo wallet', 'Подключить демо-кошелёк')}
							</button>
						</div>
						<div className="row">
							<button
								className="btn fill wide-btn"
								disabled={!ready || state === 'running'}
								onClick={run}
							>
								{t('Run contribution demo →', 'Запустить демо вклада →')}
							</button>
							<button className="btn" disabled={state === 'running'} onClick={reset}>
								{t('Reset', 'Сбросить')}
							</button>
						</div>
						<small>
							{t(
								'Demo only: the file stays in this browser session. No upload, wallet connection, proof generation or VANA transaction is performed.',
								'Только демо: файл остаётся в браузере. Загрузка, подключение кошелька, генерация доказательства и транзакция в VANA не выполняются.',
							)}
						</small>
					</div>
				</section>

				<section className="win">
					<h4>{t('Contribution telemetry', 'Статус вклада')}</h4>
					<div className="ctl" aria-live="polite">
						<StatusPill
							state={
								state === 'success'
									? 'success'
									: state === 'error'
										? 'error'
										: state === 'running'
											? 'warning'
											: 'neutral'
							}
						>
							STATUS:{' '}
							{state === 'success'
								? 'DEMO COMPLETED'
								: state === 'running'
									? 'PROCESSING'
									: 'AWAITING INPUT'}
						</StatusPill>
						<div className="kv">
							<b>{t('Validation checks', 'Проверки')}</b>
							<div>
								Audio file{' '}
								<span className={fileOk ? 'ok' : 'no'}>
									{fileOk ? 'PASSED' : 'PENDING'}
								</span>
							</div>
							<div>
								Contributor consent{' '}
								<span className={consent ? 'ok' : 'no'}>
									{consent ? 'CONFIRMED' : 'REQUIRED'}
								</span>
							</div>
							<div>
								Demo wallet{' '}
								<span className={wallet ? 'ok' : 'no'}>
									{wallet ? 'CONNECTED' : 'NOT CONNECTED'}
								</span>
							</div>
						</div>
						<div className="kv">
							<b>{t('Contribution receipt', 'Квитанция вклада')}</b>
							<code>{receipt}</code>
							<small>
								{t(
									'A local demo reference, not an on-chain transaction hash.',
									'Локальный идентификатор демо, не хеш ончейн-транзакции.',
								)}
							</small>
						</div>
						<h5>{t('Execution log', 'Журнал выполнения')}</h5>
						<Terminal live empty="> waiting for contribution…">
							{log.join('\n')}
						</Terminal>
					</div>
				</section>
			</div>
			<div className="status warn">
				<code>
					PROJECT STATUS: UI / FLOW DEMO • NO REAL AUDIO UPLOAD • NO VANA TRANSACTION
				</code>
			</div>
		</>
	)
}

import { useState } from 'react'

import { Architecture, PageHeader, Tabs } from '../../components'
import { useTimerSequence } from '../../hooks/useTimerSequence'
import { eventTimestamp } from '../../lib/format'
const tabs = [
	'Overview / Architecture',
	'Interactive Demo',
	'Event Log',
	'Technical Details / Go Code',
]
const code = `func (r *Relayer) ProcessEvent(ctx context.Context, ev *BaseDepositEvent) error {
    sig, err := r.SignPayload(ev.Payload())
    if err != nil {
        return err
    }
    return r.SubmitSignature(ctx, ev.TxHash, sig)
}`

export function Cape({ lang }: { lang: 0 | 1 }) {
	const t = (en: string, ru: string) => (lang ? ru : en)
	const [tab, setTab] = useState(0)
	const [toStacks, setDir] = useState(true)
	const [amount, setAmount] = useState('100.00')
	const [addr, setAddr] = useState('SP2H...9X4B')
	const [delay, setDelay] = useState(2500)
	const [online, setOnline] = useState([true, true, true])
	const [step, setStep] = useState(-1)
	const [running, setRunning] = useState(false)
	const [signed, setSigned] = useState(0)
	const [log, setLog] = useState<string[]>([])
	const { schedule, clear } = useTimerSequence()
	const [from, to] = toStacks ? ['Base', 'Stacks'] : ['Stacks', 'Base']
	const steps = [
		'Deposit / Lock',
		'Event Emitted',
		'Indexing',
		'Independent Verification',
		'Quorum 2-of-3',
		`${to} Release`,
		'Finalized',
	]
	const up = online.filter(Boolean).length
	const failed = !running && step === 4
	const amountOk =
		/^(?:0|[1-9]\d*)(?:\.\d{1,6})?$/.test(amount.trim()) &&
		Number.isFinite(Number(amount)) &&
		Number(amount) > 0
	const valid = amountOk && addr.trim() !== ''
	const add = (s: string) => setLog((l) => [...l, `[${eventTimestamp()}] ${s}`])
	const reset = () => {
		clear()
		setStep(-1)
		setRunning(false)
		setSigned(0)
		setLog([])
	}

	const run = () => {
		reset()
		setRunning(true)
		const next = (i: number) => {
			setStep(i)
			if (i === 0) add(`DEPOSIT: ${amount} USDC locked on ${from}`)
			if (i === 1) add(`EVENT_LISTEN: DepositEvent for ${addr}`)
			if (i === 2) add('INDEXER: event stored in PostgreSQL')
			if (i === 3) {
				setSigned(up)
				online.forEach((o, n) =>
					add(
						o
							? `VALIDATOR_0${n + 1}: deposit verified, payload signed`
							: `VALIDATOR_0${n + 1}: offline`,
					),
				)
			}
			if (i === 4) {
				if (up < 2) {
					setRunning(false)
					return add(`ERROR: quorum not reached (${up}/3)`)
				}
				add(`QUORUM_REACHED: ${up}/3 signatures`)
			}
			if (i === 5) add(`RELAYER: releasing on ${to}`)
			if (i === steps.length) {
				setStep(steps.length)
				setRunning(false)
				return add('FINALIZED (simulated)')
			}
			schedule(delay / 2, () => next(i + 1))
		}
		next(0)
	}
	const show = (i: number) => tab === i
	const status = (i: number) =>
		i < step
			? 'DONE'
			: i === step
				? failed
					? 'FAILED'
					: running
						? 'PROCESSING'
						: step === steps.length
							? 'DONE'
							: 'PENDING'
				: 'PENDING'

	return (
		<>
			<PageHeader
				file="projects / capebridge_bridge.sh"
				title="CapeBridge - Base ↔ Stacks Bridge"
				description={t(
					'Cross-chain bridge connecting Base and Stacks via federated validator nodes.',
					'Кроссчейн-мост между Base и Stacks на федеративных валидаторах.',
				)}
				meta={
					<>
						<a className="tag" href="https://github.com/cape4labs/capebridge">
							github.com/cape4labs/capebridge
						</a>
						<span className="tag warn">HACKATHON DEMO • NOT AUDITED</span>
						<span className="tag">Stacks BUIDL Battle #2</span>
					</>
				}
			/>
			<Tabs
				id="cape"
				label="CapeBridge project sections"
				items={tabs}
				value={tab}
				onChange={setTab}
			/>

			{show(0) && (
				<section
					className="win"
					id="cape-panel-0"
					role="tabpanel"
					aria-labelledby="cape-tab-0"
				>
					<h4>Bridge architecture: lock &amp; release mechanics</h4>
					<div className="arch">
						<div>
							<small>{from.toUpperCase()}</small>
							<b>USDC{toStacks ? '' : 'x'} Pool</b>
						</div>
						<i>Event Indexer →</i>
						<div>
							<small>VALIDATORS</small>
							<b>Federated 2-of-3</b>
						</div>
						<i>Relayer Call →</i>
						<div>
							<small>{to.toUpperCase()}</small>
							<b>USDC{toStacks ? 'x' : ''} Release</b>
						</div>
					</div>
					<p className="center">
						No mint/burn • No wrapped tokens • Official Circle tokens
					</p>
					<Architecture
						title="Federated cross-chain settlement"
						summary="CapeBridge coordinates a cross-chain USDC transfer using independent validator observations and a 2-of-3 confirmation threshold. The bridge flow is modeled as a source-chain deposit, event observation, federated confirmation and destination-chain release; the demo visualizes the lifecycle rather than submitting a live transfer."
						layers={[
							{
								name: 'User deposit',
								role: 'Source-chain transaction',
								detail: 'A user initiates a USDC deposit on the source network. The deposit event is the canonical input for the bridge workflow.',
							},
							{
								name: 'Chain observers',
								role: 'Event indexing',
								detail: 'Backend nodes monitor source-chain events, parse the deposit data and persist the observed transfer so it can be reconciled and processed.',
							},
							{
								name: 'Validator federation',
								role: '2-of-3 confirmation',
								detail: 'Three independent nodes evaluate the same deposit. A transfer advances only after at least two validators confirm the event and its parameters.',
							},
							{
								name: 'Relayer / coordinator',
								role: 'Cross-chain workflow',
								detail: 'The relayer tracks the transfer state, coordinates validator responses and submits the destination-side release call when the threshold is met.',
							},
							{
								name: 'Destination settlement',
								role: 'USDC release',
								detail: 'The destination-side contract or integration releases the corresponding USDC to the intended recipient, with transaction state tracked through finalization.',
							},
							{
								name: 'Persistence and recovery',
								role: 'Operational consistency',
								detail: 'Transfer records, validator votes and processing states support retries, duplicate-event handling and recovery after temporary node or RPC failures.',
							},
						]}
						decisions={[
							'Use a threshold rather than trusting one relayer process.',
							'Treat source-chain events as untrusted until independently confirmed.',
							'Make processing idempotent to avoid duplicate releases.',
							'Keep the demo clearly separated from live token movement.',
						]}
					/>
				</section>
			)}

			{tab === 1 && (
				<section id="cape-panel-1" role="tabpanel" aria-labelledby="cape-tab-1">
					<div className="grid two">
						<section className="win">
							<h4>Simulation controls</h4>
							<div className="ctl">
								<div className="pair">
									{[true, false].map((d) => (
										<button
											key={String(d)}
											className={'btn' + (toStacks === d ? ' fill' : '')}
											onClick={() => {
												reset()
												setDir(d)
											}}
										>
											{d ? 'BASE → STACKS' : 'STACKS → BASE'}
										</button>
									))}
								</div>
								<label>
									Transfer Amount (USDC)
									<input
										inputMode="decimal"
										value={amount}
										disabled={running}
										onChange={(e) => setAmount(e.target.value)}
									/>
								</label>
								<label>
									Recipient Address
									<input
										value={addr}
										disabled={running}
										onChange={(e) => setAddr(e.target.value)}
									/>
								</label>
								<label>
									Simulated Network Delay: {(delay / 1000).toFixed(1)}s
									<input
										type="range"
										min="500"
										max="5000"
										step="500"
										value={delay}
										disabled={running}
										onChange={(e) => setDelay(+e.target.value)}
									/>
								</label>
								<div className="row">
									{online.map((o, i) => (
										<button
											key={i}
											className={'toggle' + (o ? ' on' : '')}
											aria-pressed={o}
											onClick={() => {
												reset()
												setOnline(online.map((v, j) => (j === i ? !v : v)))
											}}
										>
											Node 0{i + 1}: {o ? 'ONLINE' : 'OFFLINE'}
										</button>
									))}
								</div>
								<button
									className="btn fill wide-btn"
									disabled={running || !valid}
									onClick={run}
								>
									SIMULATE CROSS-CHAIN TRANSFER →
								</button>
							</div>
						</section>
						<section className="win">
							<h4>Federated validators (2-of-3 quorum)</h4>
							<div className="ctl">
								{online.map((o, i) => {
									const s = !o ? 'OFFLINE' : step >= 3 ? 'CONFIRMED' : 'PENDING'
									return (
										<div className="node" key={i}>
											<div>
												<b>Node 0{i + 1}</b>
												<small>
													Base/Stacks indexing | PostgreSQL | Stacks
													signing
												</small>
											</div>
											<span
												className={
													'tag ' + (s === 'CONFIRMED' ? 'good' : 'warn')
												}
											>
												{s}
											</span>
										</div>
									)
								})}
								<div className="node">
									<div style={{ flex: 1 }}>
										<b>Quorum status</b>
										<div className="meter">
											<i style={{ width: `${(signed / 3) * 100}%` }} />
										</div>
									</div>
									<small>{signed} / 3</small>
								</div>
							</div>
						</section>
					</div>
					<section className="win">
						<h4>Step-by-step pipeline status</h4>
						<ol className="pipe pad">
							{steps.map((s, i) => (
								<li
									key={s}
									className={
										i < step
											? 'done'
											: i === step
												? failed
													? 'fail'
													: 'run'
												: ''
									}
								>
									0{i + 1}: {s}
									<br />
									<b>{status(i)}</b>
								</li>
							))}
						</ol>
					</section>
				</section>
			)}

			{show(2) && (
				<section
					className="win"
					id="cape-panel-2"
					role="tabpanel"
					aria-labelledby="cape-tab-2"
				>
					<h4>Live event log</h4>
					<pre aria-live="polite">{log.join('\n') || '> waiting for deposit…'}</pre>
				</section>
			)}
			{show(3) && (
				<section
					className="win"
					id="cape-panel-3"
					role="tabpanel"
					aria-labelledby="cape-tab-3"
				>
					<h4>Go code preview (illustrative)</h4>
					<pre>{code}</pre>
				</section>
			)}
		</>
	)
}

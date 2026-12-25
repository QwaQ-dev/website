import { useState } from 'react'

import { Architecture, PageHeader, Tabs } from '../../components'
import { useTimerSequence } from '../../hooks/useTimerSequence'
import { eventTimestamp } from '../../lib/format'
const tabs = [
	'Overview & Core Operations',
	'Interactive Simulation',
	'Operational Pipeline',
	'Contract Interface',
]
const ops = ['LOCK TOKEN', 'VESTING SCHEDULE', 'BURN TOKEN']
const contracts = [
	['Lock Token', 'Lock Contract: Lock / NFT receipt'],
	['Vesting Schedule', 'Vesting Contract: Linear unlock'],
	['Token Burn', 'Burn: unrecoverable zero address'],
]
const iface = `// abstract interface (illustrative)
event DisposalLocked(
	address indexed sender,
	address indexed asset,
	uint256 indexed depositId,
	bool isNFT,
	uint256 quantity,
	uint64 unlockAt,
	address vault
);
event DisposalLockReleased(
	address indexed caller,
	address indexed beneficiary,
	uint256 indexed depositId,
	address asset,
	bool isNFT,
	uint256 quantity,
	address destination
);
event RewardTokenUpdated(address indexed previousToken, address indexed newToken);
event ActionRewardPaid(address indexed recipient, address indexed token, uint256 amount);

`

export function Capsule({ lang }: { lang: 0 | 1 }) {
	const t = (en: string, ru: string) => (lang ? ru : en)
	const [tab, setTab] = useState(0)
	const [op, setOp] = useState(0)
	const [amount, setAmount] = useState('25000')
	const [months, setMonths] = useState(6)
	const [addr, setAddr] = useState('0x3bc141b7d52a2893f4e2000000000000000000aa')
	const [nft, setNft] = useState(true)
	const [step, setStep] = useState(-1)
	const [passed, setPassed] = useState(0)
	const [log, setLog] = useState<string[]>([])
	const { schedule, clear } = useTimerSequence()
	const n = Number(amount),
		burn = op === 2
	const amountOk = /^\d+$/.test(amount.trim()) && Number.isSafeInteger(n) && n > 0
	const checks: [string, boolean][] = [
		['require(amount > 0)', amountOk],
		['require(beneficiary != address(0))', burn || /^0x(?!0{40})[0-9a-fA-F]{40}$/.test(addr)],
		['token.allowance(msg.sender, this)', amountOk],
	]
	const ready = checks.every((c) => c[1])
	const busy = step >= 0 && step < 4
	const total = amountOk ? n.toLocaleString('en-US') : '0'
	const unlocked = burn ? 0 : Math.floor(((n || 0) * passed) / months)
	const reset = () => {
		clear()
		setStep(-1)
		setPassed(0)
		setLog([])
	}

	const run = () => {
		reset()
		const lines = [
			`INFO: Initializing ${ops[op]} for ${total} CAPS`,
			'CHECK: ERC20 allowance verified (simulated)',
			`CALL: Capsule.${['lockTokens', 'createVesting', 'burn'][op]}(${total}${burn ? '' : `, ${months * 30} days`})`,
			`EMIT: ${['TokensLocked', 'TokensVested', 'TokensBurned'][op]}`,
			`SIMULATED STATE: done${op === 0 && nft ? ', NFT receipt recorded' : ''}`,
		]
		lines.forEach((l, i) =>
			schedule(i * 600, () => {
				setStep(i)
				setLog((x) => [...x, `[${eventTimestamp()}] ${l}`])
			}),
		)
	}
	const change = (f: () => void) => {
		reset()
		f()
	}
	const show = (i: number) => tab === i

	return (
		<>
			<PageHeader
				file="projects / capsule_token_management.sh"
				title="04 / Capsule - Token Lock &amp; Vesting"
				description={t(
					'On-chain token lifecycle management: locking, vesting, NFT mechanics, and burn on Kinetiq HyperEVM testnet',
					'Управление жизненным циклом токенов: lock, vesting, NFT и burn в тестнете Kinetiq HyperEVM',
				)}
				meta={
					<>
						{[
							'Token management',
							'ERC-20 locking',
							'Token vesting',
							'Token burn',
							'HyperEVM testnet',
						].map((x) => (
							<span className="tag" key={x}>
								{x}
							</span>
						))}
						<span className="repo">
							<a href="https://github.com/QwaQ-dev/capsule">[ GitHub ]</a>{' '}
							<a href="https://capsule-enter.space">[ Demo ]</a>
						</span>
					</>
				}
			/>
			<Tabs
				id="capsule"
				label="Capsule project sections"
				items={tabs}
				value={tab}
				onChange={setTab}
			/>

			{tab === 0 && (
				<section
					className="win"
					id="capsule-panel-0"
					role="tabpanel"
					aria-labelledby="capsule-tab-0"
				>
					<h4>Token lifecycle management architecture</h4>
					<div className="life">
						{contracts.map(([a, b], i) => (
							<div key={a} className={op === i ? 'lit' : ''}>
								<code>User Wallet (wagmi/viem)</code>
								<span>
									→ ({i + 1}) {a} →
								</span>
								<b>{b}</b>
								<span>⇢ Events</span>
							</div>
						))}
					</div>
					<Architecture
						title="Token lifecycle and contract boundaries"
						summary="Capsule groups token operations around explicit lifecycle transitions: locking assets, releasing vested balances over time and irreversibly burning tokens. The frontend prepares parameters and wallet calls, while contract state and emitted events define the authoritative lifecycle."
						layers={[
							{
								name: 'User interface',
								role: 'Operation selection and validation',
								detail: 'The React interface selects an operation, validates token quantities, beneficiary addresses and duration, then prepares the appropriate wallet request.',
							},
							{
								name: 'Wallet and allowance',
								role: 'Authorization boundary',
								detail: 'wagmi/viem request account access and token approval. The contract must not assume that a frontend-side validation grants spending permission.',
							},
							{
								name: 'Lock operation',
								role: 'Asset custody and lock record',
								detail: 'The lock path accepts approved tokens, records beneficiary and timing parameters, and can associate a receipt representation with the lock.',
							},
							{
								name: 'Vesting operation',
								role: 'Time-based release',
								detail: 'A vesting schedule tracks its start, duration, beneficiary and claimed state. Claimable amounts are derived from elapsed time and the schedule rules.',
							},
							{
								name: 'Burn operation',
								role: 'Irreversible supply reduction',
								detail: 'The burn path permanently removes tokens from circulation. This operation requires explicit user intent and clear irreversible-action messaging.',
							},
							{
								name: 'Events and state reads',
								role: 'Lifecycle observability',
								detail: 'Contract events and read methods let the frontend reconstruct lock, vesting and burn status without treating local UI state as authoritative.',
							},
						]}
						decisions={[
							'Keep lock, vesting and burn as distinct contract operations.',
							'Validate amounts and beneficiary addresses before requesting a wallet signature.',
							'Calculate vesting from contract timestamps, not client clocks.',
							'Clearly communicate that token burns cannot be reversed.',
						]}
					/>
				</section>
			)}

			{tab === 1 && (
				<section
					className="win"
					id="capsule-panel-1"
					role="tabpanel"
					aria-labelledby="capsule-tab-1"
				>
					<h4>Interactive simulation: lifecycle operations preview</h4>
					<div className="sim">
						<div>
							<h5>1. Select operation type</h5>
							<div className="row">
								{ops.map((x, i) => (
									<button
										key={x}
										disabled={busy}
										aria-pressed={op === i}
										className={'toggle' + (op === i ? ' sel' : '')}
										onClick={() => change(() => setOp(i))}
									>
										{op === i ? '☒' : '☐'} {x}
									</button>
								))}
							</div>
							<h5>2. Specify token amount</h5>
							<label>
								CAPS Tokens
								<input
									inputMode="decimal"
									value={amount}
									disabled={busy}
									onChange={(e) => change(() => setAmount(e.target.value))}
								/>
							</label>
							<div className="row">
								{[1000, 10000, 25000, 100000].map((v) => (
									<button
										className="toggle"
										key={v}
										disabled={busy}
										onClick={() => change(() => setAmount(String(v)))}
									>
										{v.toLocaleString('en-US')} CAPS
									</button>
								))}
							</div>
							{!burn && (
								<>
									<h5>3. Configuration parameters</h5>
									<label>
										Lock Duration
										<select
											value={months}
											disabled={busy}
											onChange={(e) =>
												change(() => setMonths(+e.target.value))
											}
										>
											{[3, 6, 12, 24].map((m) => (
												<option key={m} value={m}>
													{m} Months (Linear Unlock)
												</option>
											))}
										</select>
									</label>
									<label>
										Beneficiary Address
										<input
											value={addr}
											disabled={busy}
											onChange={(e) => change(() => setAddr(e.target.value))}
										/>
									</label>
								</>
							)}
							{op === 0 && (
								<label className="chk">
									<input
										type="checkbox"
										checked={nft}
										disabled={busy}
										onChange={(e) => setNft(e.target.checked)}
									/>{' '}
									Enable NFT lock receipt representation
								</label>
							)}
							<div className="row">
								<button
									className="btn fill wide-btn"
									disabled={!ready || busy}
									onClick={run}
								>
									INITIALIZE {ops[op]} OPERATION →
								</button>
							</div>
						</div>
						<div aria-live="polite">
							<h5>5. Contract state metrics</h5>
							<div className="kv">
								<b>
									{step >= 4
										? 'OPERATION COMPLETED'
										: busy
											? 'PROCESSING'
											: 'PREVIEW'}
								</b>
								<code>
									{ops[op]}: {total} CAPS
									{burn ? ' (irreversible)' : ` for ${months} months`}
								</code>
							</div>
							<div className="kv">
								{checks.map(([c, ok]) => (
									<div key={c}>
										{c}{' '}
										<span className={ok ? 'ok' : 'no'}>
											{ok ? 'PASSED' : 'FAILED'}
										</span>
									</div>
								))}
							</div>
							{!burn && (
								<div className="kv">
									<b>
										State preview timeline: month {passed} / {months}
									</b>
									<input
										className="slider"
										aria-label="Month"
										type="range"
										min="0"
										max={months}
										value={passed}
										onChange={(e) => setPassed(+e.target.value)}
									/>
									<div className="meter">
										<i style={{ width: `${(passed / months) * 100}%` }} />
									</div>
									<code>Unlocked: {unlocked.toLocaleString('en-US')} CAPS</code>
									<code>
										Locked: {((n || 0) - unlocked).toLocaleString('en-US')} CAPS
									</code>
								</div>
							)}
							<div className="kv warn">
								⚠{' '}
								{t(
									'Simulated parameters. No real assets are used.',
									'Параметры симулируются. Реальные активы не используются.',
								)}
							</div>
						</div>
					</div>
				</section>
			)}

			<div className={tab === 1 ? 'grid two' : ''}>
				{show(2) && (
					<section className="win">
						<h4>Live simulation log</h4>
						<pre>{log.join('\n') || '> waiting for operation…'}</pre>
					</section>
				)}
				{show(3) && (
					<section className="win">
						<h4>Contract interface overview</h4>
						<pre>{iface}</pre>
					</section>
				)}
			</div>
			<div className="status">
				<code>
					PROJECT STATUS: TESTNET DEMO • NETWORK: KINETIQ HYPEREVM TESTNET • NOT AUDITED
				</code>
			</div>
		</>
	)
}

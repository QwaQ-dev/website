import { useState } from 'react'
import { siEthereum } from 'simple-icons'

import { Architecture, PageHeader, Tabs } from '../../components'
import { useTimerSequence } from '../../hooks/useTimerSequence'
import { decimalToUnits, eventTimestamp } from '../../lib/format'
const tabs = [
	'Overview & Architecture',
	'Interactive Simulation',
	'Solidity Implementation',
	'Wallet & Frontend Integration',
]
const jars = ['qwaq_dev', 'yegor_backend', 'dev_alpha', 'test_node']
const FlowGlyph = ({ type }: { type: 'wallet' | 'erc20' | 'event' }) => {
	if (type === 'wallet') {
		return (
			<svg viewBox="0 0 24 24" aria-hidden="true">
				<path d="M3 6.5A2.5 2.5 0 0 1 5.5 4H18v3H5.5a.5.5 0 0 0 0 1H20a1 1 0 0 1 1 1v8a3 3 0 0 1-3 3H5.5A2.5 2.5 0 0 1 3 17.5zm15 5.5v3h3v-3zm-1.5 1.5a1.5 1.5 0 1 0 3 0 1.5 1.5 0 0 0-3 0z" />
			</svg>
		)
	}
	if (type === 'erc20') {
		return (
			<svg viewBox="0 0 24 24" aria-hidden="true">
				<path d={siEthereum.path} />
			</svg>
		)
	}
	return (
		<svg viewBox="0 0 24 24" aria-hidden="true">
			<path d="M5 3h10l4 4v14H5V3zm9 1.5V8h3.5l-3.5-3.5zM7.5 11h9v1.5h-9V11zm0 4h9v1.5h-9V15zm0 3.5h6V20h-6v-1.5z" />
		</svg>
	)
}
const flow = [
	['User Route', '@', '/tip/:username'],
	['Frontend', '</>', 'wagmi / viem'],
	['Wallet', 'wallet', 'Connect'],
	['ERC-20', 'erc20', 'safeTransferFrom'],
	['TipJar.sol', '{ }', 'tip()'],
	['Event', 'event', 'TipReceived'],
]
const sol = `// illustrative sketch
struct Jar {
	address owner;
	uint256 goal;
	uint256 total;
}

mapping(bytes32 => Jar) private jars;
event JarCreated(string name, address indexed owner, uint256 goal);
event JarGoalUpdated(string name, uint256 goal);
event Tipped(
	string name,
	address indexed from,
	address indexed owner,
	uint256 amount,
	string message
);

constructor(address usdcAddress) {
	if (usdcAddress == address(0)) revert InvalidAddress();
	usdc = IERC20(usdcAddress);
}

function createJar(string calldata name, uint256 goal) external {
	bytes32 key = _usernameKey(name);
	if (jars[key].owner != address(0)) revert JarAlreadyExists();

	jars[key] = Jar({owner: msg.sender, goal: goal, total: 0});
	emit JarCreated(name, msg.sender, goal);
}

function tip(string calldata name, uint256 amount, string calldata message) external {
	bytes32 key = _usernameKey(name);
	Jar storage jar = jars[key];
	if (jar.owner == address(0)) revert JarNotFound();
	if (amount < MIN_TIP) revert InvalidAmount();
	if (bytes(message).length > MAX_MESSAGE_LENGTH) revert MessageTooLong();

	// Effects before interactions; SafeERC20 reverts the whole transaction on failure.
	jar.total += amount;
	usdc.safeTransferFrom(msg.sender, jar.owner, amount);

	emit Tipped(name, msg.sender, jar.owner, amount, message);
}
`

const front = `// illustrative sketch
const { address, chainId, isConnected } = useAccount()
const { data: allowance, refetch: refetchAllowance } = useReadContract({
	address: tokenAddress, abi: erc20Abi, functionName: 'allowance',
	args: address && jarAddress ? [address, jarAddress] : undefined,
query: { enabled: Boolean(address && jarAddress) },
})
const { writeContract, data: hash, isPending, error: writeError } = useWriteContract()
const { isLoading: confirming, isSuccess } = useWaitForTransactionReceipt({ hash })
const parsedAmount = useMemo(() => {
	try { return parseUnits(amount, 6) } catch { return 0n }
}, [amount])
`

export function TipJar({ lang }: { lang: 0 | 1 }) {
	const t = (en: string, ru: string) => (lang ? ru : en)
	const [tab, setTab] = useState(0)
	const [name, setName] = useState('qwaq_dev')
	const [amount, setAmount] = useState('10.00')
	const [step, setStep] = useState(-1)
	const [log, setLog] = useState<string[]>([])
	const { schedule, clear } = useTimerSequence()
	const nameOk = /^[a-z0-9_]{3,32}$/.test(name)
	const exists = jars.includes(name)
	const amountFormatOk = /^(?:0|[1-9]\d*)(?:\.\d{1,6})?$/.test(amount.trim())
	const units = amountFormatOk ? decimalToUnits(amount, 6) : null
	const amountOk = units !== null && units >= 10_000n
	const ready = nameOk && exists && amountOk
	const busy = step >= 0 && step < flow.length
	const reset = () => {
		clear()
		setStep(-1)
		setLog([])
	}

	const run = () => {
		reset()
		const lines = [
			`INFO: Resolving username ${name}`,
			`INFO: Amount ${amount} USDC (${(units ?? 0n).toString()} units)`,
			'CHECK: wallet connected (simulated)',
			'CHECK: SafeERC20.safeTransferFrom passed',
			`CALL: TipJar.tip("${name}", ${(units ?? 0n).toString()})`,
			'EMIT: TipReceived - simulation completed',
		]
		lines.forEach((l, i) =>
			schedule(i * 600, () => {
				setStep(i)
				setLog((x) => [...x, `[${eventTimestamp()}] ${l}`])
				if (i === lines.length - 1) setStep(flow.length)
			}),
		)
	}
	const check = (label: string, ok: boolean) => (
		<div>
			{label}: <span className={ok ? 'ok' : 'no'}>[ {ok ? 'PASSED' : 'FAILED'} ]</span>
		</div>
	)
	const show = (i: number) => tab === i

	return (
		<>
			<PageHeader
				file="projects / tipjar_dapp.sh"
				title="03 / TipJar - USDC Tipping dApp"
				description={t(
					'A simple way to receive USDC tips: personal smart-contract jars with wagmi, viem and SafeERC20',
					'Простой способ получать чаевые в USDC: персональные банки на смарт-контракте, wagmi, viem и SafeERC20',
				)}
				meta={
					<>
						{[
							'Web3 payments',
							'Solidity',
							'ERC-20 SafeERC20',
							'Foundry tests',
							'React / Vite / wagmi',
						].map((x) => (
							<span className="tag" key={x}>
								{x}
							</span>
						))}
						<span className="repo">
							<a href="https://github.com/QwaQ-dev/tipjar">[ GitHub ]</a>{' '}
							<a href="https://tipjar-one-beryl.vercel.app">[ Demo ]</a>
						</span>
					</>
				}
			/>
			<Tabs
				id="tipjar"
				label="TipJar project sections"
				items={tabs}
				value={tab}
				onChange={setTab}
			/>

			{show(0) && (
				<section
					className="win"
					id="tipjar-panel-0"
					role="tabpanel"
					aria-labelledby="tipjar-tab-0"
				>
					<h4>System architecture &amp; transaction flow</h4>
					<div className="flow">
						{flow.map(([a, glyph, detail], i) => (
							<div key={a} className={step === i ? 'lit' : ''}>
								<span>
									{glyph === 'wallet' || glyph === 'erc20' || glyph === 'event' ? (
										<FlowGlyph type={glyph} />
									) : (
										glyph
									)}
								</span>
								<b>{a}</b>
								<code>{detail}</code>
							</div>
						))}
					</div>
					<Architecture
						title="Non-custodial USDC payment flow"
						summary="TipJar uses a small on-chain payment contract as the settlement boundary and a React frontend as the user-facing entry point. The application resolves a public username to a recipient jar, prepares an exact USDC amount and asks the connected wallet to authorize the contract call."
						layers={[
							{
								name: 'Profile route',
								role: 'Recipient discovery',
								detail: 'The /tip/:username route loads the selected recipient context and presents the jar details without taking custody of user funds.',
							},
							{
								name: 'React application',
								role: 'Input and transaction preparation',
								detail: 'Validates the username and amount, converts the decimal USDC value to integer base units and prepares the contract interaction.',
							},
							{
								name: 'Wallet connection',
								role: 'User authorization',
								detail: 'wagmi and viem connect the user wallet, expose the active account and request the required transaction signature.',
							},
							{
								name: 'TipJar.sol',
								role: 'On-chain business rules',
								detail: 'Checks the recipient jar and amount, then uses SafeERC20 transferFrom semantics to move USDC directly from the sender to the recipient.',
							},
							{
								name: 'Event and accounting',
								role: 'Verifiable receipt',
								detail: 'Emits a TipReceived event and updates the on-chain total so clients and indexers can reconstruct the tipping history.',
							},
						]}
						decisions={[
							'The contract is non-custodial: funds go directly to the jar owner.',
							'Use integer token units; USDC uses six decimals.',
							'Rely on ERC-20 allowance and wallet authorization before transferFrom.',
							'Treat frontend state as presentation; the contract remains authoritative.',
						]}
					/>
				</section>
			)}

			{tab === 1 && (
				<section
					className="win"
					id="tipjar-panel-1"
					role="tabpanel"
					aria-labelledby="tipjar-tab-1"
				>
					<h4>Interactive simulation: tip preview &amp; transaction generator</h4>
					<div className="sim">
						<div>
							<h5>1. Recipient username</h5>
							<label>
								username
								<input
									value={name}
									disabled={busy}
									onChange={(e) => {
										reset()
										setName(e.target.value)
									}}
								/>
							</label>
							<div className={nameOk && exists ? 'ok' : 'no'}>
								{!nameOk
									? '[ ERROR: a-z, 0-9, _ / length 3–32 ]'
									: exists
										? `[ OK: valid, length ${name.length}/32 ]`
										: '[ ERROR: jar not found ]'}
							</div>
							<h5>2. Select recipient jar</h5>
							<div className="presets">
								{jars.map((j) => (
									<button
										key={j}
										disabled={busy}
										aria-pressed={name === j}
										onClick={() => {
											reset()
											setName(j)
										}}
									>
										{name === j ? '☒' : '☐'} @{j}
									</button>
								))}
							</div>
							<h5>3. Enter tip amount (USDC)</h5>
							<div className="row">
								{[1, 5, 10, 25].map((v) => (
									<button
										key={v}
										disabled={busy}
										className={'btn' + (Number(amount) === v ? ' fill' : '')}
										onClick={() => {
											reset()
											setAmount(v.toFixed(2))
										}}
									>
										${v} USDC
									</button>
								))}
							</div>
							<label>
								Amount (min 0.01)
								<input
									inputMode="decimal"
									value={amount}
									disabled={busy}
									onChange={(e) => {
										reset()
										setAmount(e.target.value)
									}}
								/>
							</label>
							<div className="row">
								<button
									className="btn fill wide-btn"
									disabled={!ready || busy}
									onClick={run}
								>
									GENERATE SIMULATED TIP TRANSACTION →
								</button>
							</div>
						</div>
						<div aria-live="polite">
							<h5>5. Contract call telemetry [simulated]</h5>
							<div className="kv">
								<b>
									{step >= flow.length
										? 'SIMULATION COMPLETED'
										: ready
											? 'READY FOR BROADCAST'
											: 'CHECK INPUT'}
								</b>
								<code>Function: tip(address _to, uint256 _amount)</code>
								<code>_to: @{name}</code>
								<code>
									_amount: {amountOk ? (units ?? 0n).toString() : '-'} (decimals:
									6)
								</code>
							</div>
							<div className="kv">
								{check('require(jarExists)', exists)}
								{check('require(amount >= MIN_TIP)', amountOk)}
							</div>
							<div className="kv">
								<b>Event preview:</b>
								<code>
									emit TipReceived(you, @{name},{' '}
									{amountOk ? (units ?? 0n).toString() : '0'})
								</code>
							</div>
							<small>
								{t(
									'Local simulation. No tokens are moved.',
									'Локальная симуляция. Токены не переводятся.',
								)}
							</small>
						</div>
					</div>
				</section>
			)}

			<div className={tab === 1 ? 'grid two' : ''}>
				{tab === 1 && (
					<section className="win" id="tipjar-log">
						<h4>Live simulation log</h4>
						<pre>{log.join('\n') || '> waiting for tip…'}</pre>
					</section>
				)}
				{show(2) && (
					<section
						className="win"
						id="tipjar-panel-2"
						role="tabpanel"
						aria-labelledby="tipjar-tab-2"
					>
						<h4>Solidity snippet (TipJar.sol)</h4>
						<pre>{sol}</pre>
					</section>
				)}
				{tab === 3 && (
					<section
						className="win"
						id="tipjar-panel-3"
						role="tabpanel"
						aria-labelledby="tipjar-tab-3"
					>
						<h4>Wallet &amp; frontend integration</h4>
						<pre>{front}</pre>
					</section>
				)}
			</div>
			<div className="status warn">
				<code>PROJECT STATUS: PROTOTYPE • NETWORK: ARC • NOT AUDITED</code>
			</div>
		</>
	)
}

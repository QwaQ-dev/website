import { useState } from 'react'

import { Architecture, PageHeader, Tabs } from '../../components'
import { useTimerSequence } from '../../hooks/useTimerSequence'
import { eventTimestamp } from '../../lib/format'
const presets = [
	['Price / Numeric Feed', 'ETH/USD $3,482.10', '348210'],
	['API Response Payload', 'Weather / Geo JSON', '{temp:-12}'],
	['Reserves / Proof of Liquidity', '$12.5M TVL', '12500000'],
	['Custom Event Attestation', '', '0xEVENT'],
]
const flow = [
	['Off-chain Data Source', 'DB', 'API / external inputs'],
	['Poseidon2 Hashing', '#', 'Canonical payload hash'],
	['Schnorr Signatures', 'SIG', 'Independent operator signatures'],
	['3-of-5 Validator Quorum', '3/5', 'Threshold policy'],
	['Noir Circuit Verification', 'ZK', 'Private proof validation'],
	['Aztec Contract', 'AZ', 'Verified data consumption'],
]
const noir = `// Illustrative verification sketch - not a production circuit
fn main(
    pub_keys: [Field; 5],
    signatures: [Signature; 5],
    message: Field,
    threshold: u32
) {
    let mut valid_count = 0;
    for i in 0..5 {
        if verify_schnorr(pub_keys[i], signatures[i], message) {
            valid_count += 1;
        }
    }
    assert(valid_count >= threshold);
}`
const tabs = [
	'Overview / Architecture',
	'Interactive Demo',
	'Live Event Log',
	'Technical Details / Noir Code',
]
const hex = () =>
	'0x' +
	Array.from({ length: 16 }, () => Math.floor(Math.random() * 16).toString(16)).join('') +
	'...'

export function Vdi({ lang }: { lang: 0 | 1 }) {
	const t = (en: string, ru: string) => (lang ? ru : en)
	const [tab, setTab] = useState(0)
	const [preset, setPreset] = useState(0)
	const [ops, setOps] = useState([true, true, true, false, false])
	const [stage, setStage] = useState(0) // 0 idle, 1 processing, 2 proof ready, 3 verified, 4 quorum failed
	const [active, setActive] = useState(-1)
	const [proof, setProof] = useState({ hash: '-', sig: '-', zk: '-' })
	const [log, setLog] = useState<string[]>([])
	const { schedule, clear } = useTimerSequence()
	const count = ops.filter(Boolean).length
	const add = (s: string) => setLog((l) => [...l, `[${eventTimestamp()}] ${s}`])
	const reset = () => {
		clear()
		setStage(0)
		setActive(-1)
		setProof({ hash: '-', sig: '-', zk: '-' })
		setLog([])
	}
	const later = (i: number, f: () => void) => {
		schedule(i * 600, f)
	}

	const generate = () => {
		reset()
		setStage(1)
		add('INFO: Initializing oracle attestation request')
		setActive(0)
		later(1, () => {
			setActive(1)
			const hash = hex()
			setProof((p) => ({ ...p, hash }))
			add(`INFO: Polled ${presets[preset][0]}, Poseidon2 hash computed`)
		})
		later(2, () => {
			setActive(2)
			add(`OK: ${count} operators submitted Schnorr signatures`)
			if (count < 5) add(`WARN: ${5 - count} operators unresponsive (timeout)`)
		})
		later(3, () => {
			setActive(3)
			if (count < 3) {
				setStage(4)
				return add(`ERROR: Quorum not met (${count}/5, need 3)`)
			}
			setProof((p) => ({
				...p,
				sig: ops
					.map((online, i) => (online ? `operator_0${i + 1}: ${hex()}` : ''))
					.filter(Boolean)
					.join('\n'),
			}))
			add('OK: Quorum threshold (3/5) reached')
		})
		if (count >= 3)
			later(4, () => {
				setActive(4)
				setStage(2)
				setProof((p) => ({ ...p, zk: hex() }))
				add('PROOF: Noir circuit proof generated (simulated)')
			})
	}
	const verify = () => {
		setActive(5)
		setStage(3)
		add('AZTEC: Contract verification passed (simulated)')
	}
	const state =
		stage === 3
			? 'ATTESTATION VERIFIED [ SUCCESS ]'
			: stage === 4
				? 'QUORUM FAILED [ REJECTED ]'
				: stage === 2
					? 'PROOF READY'
					: stage === 1
						? 'PROCESSING'
						: 'IDLE'
	const show = (i: number) => tab === i

	return (
		<>
			<PageHeader
				file="projects / vdi_infrastructure.sh"
				title="VDI - Verifiable Data Infrastructure"
				description={t(
					'Private off-chain data oracle and cryptographic attestation system on Aztec via Noir ZK-circuits',
					'Приватный оракул off-chain данных и криптографические аттестации на Aztec через Noir ZK-схемы',
				)}
				meta={
					<>
						{[
							'Off-chain → on-chain flow',
							'Aztec L2',
							'Noir ZK Circuits',
							'Poseidon2',
							'3/5 quorum',
						].map((x) => (
							<span className="tag" key={x}>
								{x}
							</span>
						))}
						<span className="repo">
							<a href="https://github.com/QwaQ-dev/vdi_aztec">[ GitHub ]</a>{' '}
							<a href="https://vdi-aztec.go.altare.global/">[ Demo ]</a>
						</span>
					</>
				}
			/>
			<Tabs
				id="vdi"
				label="VDI project sections"
				items={tabs}
				value={tab}
				onChange={setTab}
			/>

			{show(0) && (
				<section
					className="win"
					id="vdi-panel-0"
					role="tabpanel"
					aria-labelledby="vdi-tab-0"
				>
					<h4>System architecture schema (off-chain → on-chain)</h4>
					<div className="flow">
						{flow.map(([n, g, detail], i) => (
							<div key={n} className={active === i ? 'lit' : ''}>
								<span>{g}</span>
								<b>{n}</b>
								<code>{detail}</code>
							</div>
						))}
					</div>
					<Architecture
						title="VDI attestation pipeline"
						summary="VDI separates data acquisition, operator coordination, cryptographic signing and on-chain verification. The off-chain network prepares a compact attestation; the Aztec consumer verifies its domain, feed, freshness and authorization before private application logic can use it."
						layers={[
							{
								name: 'Source adapters',
								role: 'External data boundary',
								detail: 'Fetch data from independent providers, normalize source responses and reject stale or malformed observations before they enter a round.',
							},
							{
								name: 'Operator nodes',
								role: 'Independent observation and signing',
								detail: 'Each operator observes the feed independently, produces a report and signs the canonical attestation payload with its own key.',
							},
							{
								name: 'Coordinator / quorum',
								role: 'Round assembly and policy enforcement',
								detail: 'Collects operator reports, checks the configured threshold and spread policy, then assembles the accepted signature set. Coordination does not replace independent observations.',
							},
							{
								name: 'Attestation encoder',
								role: 'Canonical payload and commitment',
								detail: 'Encodes feed identity, value, decimals, timestamps, round metadata and operator-set identity into a deterministic payload and Poseidon2 commitment.',
							},
							{
								name: 'Noir verifier',
								role: 'Cryptographic verification boundary',
								detail: 'Checks the attestation structure and signatures against the configured operator set and application constraints inside the Noir verification flow.',
							},
							{
								name: 'Aztec consumer',
								role: 'Private contract integration',
								detail: 'Consumes the verified attestation in private execution, enforces freshness and monotonic round rules, and exposes only the application result required by contract logic.',
							},
						]}
						decisions={[
							'Keep source collection and signing independent from the coordinator.',
							'Reject stale observations and rounds that violate feed policy.',
							'Bind signatures to a versioned domain and operator-set identity.',
							'Keep sensitive feed values inside the private contract flow where required.',
						]}
					/>
				</section>
			)}

			{tab === 1 && (
				<section
					className="win"
					id="vdi-panel-1"
					role="tabpanel"
					aria-labelledby="vdi-tab-1"
				>
					<h4>Interactive simulation: attestation &amp; quorum verifier</h4>
					<div className="sim">
						<div>
							<h5>1. Select data preset</h5>
							<div className="presets">
								{presets.map(([n, d], i) => (
									<button
										key={n}
										aria-pressed={preset === i}
										onClick={() => {
											reset()
											setPreset(i)
										}}
									>
										{preset === i ? '☒' : '☐'} {n}
										<small>{d}</small>
									</button>
								))}
							</div>
							<h5>2. Oracle operators &amp; quorum (3-of-5 required)</h5>
							{ops.map((on, i) => (
								<button
									className="op"
									role="switch"
									aria-checked={on}
									key={i}
									onClick={() => {
										reset()
										setOps(ops.map((v, j) => (j === i ? !v : v)))
									}}
								>
									<i />
									Operator 0{i + 1}
									<em>{on ? 'ACTIVE' : 'OFFLINE'}</em>
									<span>validator_0{i + 1}.vdi</span>
									<span>{on ? 'Sign: OK' : 'TIMEOUT'}</span>
								</button>
							))}
							<div className={'quorum' + (count < 3 ? ' no' : '')}>
								QUORUM {count >= 3 ? 'MET' : 'NOT MET'}: {count} / 5
							</div>
							<div className="row">
								<button
									className="btn fill"
									disabled={stage === 1}
									onClick={generate}
								>
									Generate attestation proof
								</button>
								<button className="btn" disabled={stage !== 2} onClick={verify}>
									Verify on Aztec L2
								</button>
							</div>
						</div>
						<div aria-live="polite">
							<h5>3. Cryptographic proof &amp; Aztec verification state</h5>
							<div className="quorum">STATE: {state}</div>
							{[
								[
									'Payload summary',
									`{ data: ${presets[preset][2]}, nonce: 40921 }`,
								],
								['Poseidon2 Hash', proof.hash],
								['Operator Signatures (individual)', proof.sig],
								['Noir Circuit Proof (simulated)', proof.zk],
								['Target Aztec Contract', 'Aztec::OracleVerifier_v1.nr'],
							].map(([k, v]) => (
								<div className="kv" key={k}>
									<b>{k}:</b>
									<code>{v}</code>
								</div>
							))}
							<small>
								{t(
									'Simulation: values are generated locally.',
									'Симуляция: значения генерируются локально.',
								)}
							</small>
						</div>
					</div>
				</section>
			)}

			<div className={tab === 1 ? 'grid two' : ''}>
				{show(2) && (
					<section
						className="win"
						id="vdi-panel-2"
						role="tabpanel"
						aria-labelledby="vdi-tab-2"
					>
						<h4>Live terminal event log</h4>
						<pre>{log.join('\n') || '> waiting for request…'}</pre>
					</section>
				)}
				{show(3) && (
					<section
						className="win"
						id="vdi-panel-3"
						role="tabpanel"
						aria-labelledby="vdi-tab-3"
					>
						<h4>Noir circuit (oracle_verify.nr) - sketch</h4>
						<pre>{noir}</pre>
					</section>
				)}
			</div>
		</>
	)
}

import { useState } from 'react'
import * as C from '../../data/content'
import { Terminal } from '../../components'
import { useTimerSequence } from '../../hooks/useTimerSequence'
import { eventTimestamp } from '../../lib/format'

type Translate = (l: C.L) => string

export function ProjectDemo({ p, t }: { p: C.Project; t: Translate }) {
	const [on, setOn] = useState(p.checks.map(() => true))
	const [step, setStep] = useState(-1)
	const [state, setState] = useState<'idle' | 'run' | 'ok' | 'fail'>('idle')
	const [delay, setDelay] = useState(700)
	const [val, setVal] = useState(p.value)
	const [log, setLog] = useState<string[]>([])
	const { schedule, clear } = useTimerSequence()
	const count = on.filter(Boolean).length
	const gate = Math.min(3, p.steps.length - 1)
	const add = (s: string) => setLog((l) => [...l, `[${eventTimestamp()}] ${s}`])
	const reset = () => {
		clear()
		setStep(-1)
		setState('idle')
		setLog([])
	}
	const run = () => {
		reset()
		setState('run')
		add(`INPUT: ${val.trim()}`)
		const next = (i: number) => {
			if (i === p.steps.length) {
				setState('ok')
				return add('OK: done')
			}
			setStep(i)
			if (i === gate && count < p.need) {
				setState('fail')
				return add(`ERROR: ${count}/${p.need} at "${p.steps[i]}"`)
			}
			add(p.steps[i])
			schedule(delay, () => next(i + 1))
		}
		next(0)
	}
	const busy = state === 'run'
	return (
		<>
			<ol className="pipe">
				{p.steps.map((s, i) => {
					const k = i < step || state === 'ok' ? 'done' : i === step ? state : ''
					return (
						<li key={s} className={k}>
							{s}
						</li>
					)
				})}
			</ol>
			<div className="grid two">
				<section className="card">
					<label>
						{t(p.input)}
						<input
							value={val}
							disabled={busy}
							onChange={(e) => setVal(e.target.value)}
						/>
					</label>
					<div className="row">
						{p.checks.map((c, i) => (
							<button
								key={c}
								disabled={busy}
								aria-pressed={on[i]}
								className={'toggle' + (on[i] ? ' on' : '')}
								onClick={() => {
									reset()
									setOn(on.map((v, j) => (j === i ? !v : v)))
								}}
							>
								{c}: {on[i] ? 'ON' : 'OFF'}
							</button>
						))}
					</div>
					<p className={count >= p.need ? 'good' : 'bad'} role="status">
						{count} / {p.checks.length} confirmations (minimum {p.need})
					</p>
					<label>
						{t(C.ui.speed)}: {delay} ms
						<input
							type="range"
							min="200"
							max="2000"
							step="100"
							value={delay}
							disabled={busy}
							onChange={(e) => setDelay(+e.target.value)}
						/>
					</label>
					<div className="row">
						<button className="btn fill" disabled={busy || !val.trim()} onClick={run}>
							{t(C.ui.run)}
						</button>
						<button className="btn" onClick={reset}>
							{t(C.ui.reset)}
						</button>
					</div>
					<small>{t(C.ui.sim)}</small>
				</section>
				<section className="card" aria-live="polite">
					<h3>{t(C.ui.log)}</h3>
					<Terminal>{log.join('\n')}</Terminal>
					{state === 'ok' && <p className="good">{t(C.ui.ok)}</p>}
					{state === 'fail' && <p className="bad">{t(C.ui.fail)}</p>}
					<h3>{t(C.ui.code)}</h3>
					<pre>{p.code}</pre>
				</section>
			</div>
		</>
	)
}

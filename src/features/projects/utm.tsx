import { useEffect, useState } from 'react'

import { Architecture, PageHeader, Tabs } from '../../components'
import { eventTimestamp } from '../../lib/format'
const tabs = [
	'Overview & Backend Design',
	'Interactive Mission Dashboard',
	'Geospatial & Safety Map',
	'API Specifications',
]
const missions = [
	{
		id: 'MSN-401_RECON_ALPHA',
		area: 'Aktobe North',
		pts: [
			[120, 230],
			[260, 120],
			[330, 160],
		],
		km: 4.1,
	},
	{
		id: 'MSN-402_SURVEY_BRAVO',
		area: 'West Grid',
		pts: [
			[60, 80],
			[150, 120],
			[210, 60],
		],
		km: 2.8,
	},
	{
		id: 'MSN-398_MAPPING_CHARLIE',
		area: 'South Industrial',
		pts: [
			[100, 260],
			[210, 210],
			[260, 270],
		],
		km: 3.3,
	},
	{
		id: 'MSN-405_INSPECTION_DELTA',
		area: 'East Perimeter',
		pts: [
			[210, 80],
			[300, 150],
			[390, 270],
		],
		km: 5.2,
	},
]
// restricted zones: [x, y, width, height]
const zones = [
	[25, 190, 90, 60],
	[340, 205, 100, 70],
]
const inZone = ([x, y]: number[]) =>
	zones.some(([a, b, w, h]) => x >= a && x <= a + w && y >= b && y <= b + h)
const sample = (pts: number[][], p: number) => {
	const s = p >= 1 ? 1 : (p * 2) % 1,
		i = p >= 1 ? 1 : Math.floor(p * 2)
	return [0, 1].map((k) => pts[i][k] + (pts[i + 1][k] - pts[i][k]) * s)
}
const api = `GET    /api/missions
POST   /api/missions
GET    /api/missions/:id
PUT    /api/missions/:id/status
GET    /api/missions/:id/telemetry`

export function Utm({ lang }: { lang: 0 | 1 }) {
	const t = (en: string, ru: string) => (lang ? ru : en)
	const [tab, setTab] = useState(0)
	const [sel, setSel] = useState(0)
	const [wind, setWind] = useState(12)
	const [prog, setProg] = useState(0)
	const [flying, setFlying] = useState(false)
	const [log, setLog] = useState<string[]>([])
	const m = missions[sel]
	const blocked = Array.from({ length: 41 }, (_, i) => sample(m.pts, i / 40)).some(inZone)
	const windy = wind > 35,
		go = !windy && !blocked
	const [x, y] = sample(m.pts, prog)
	const add = (s: string) => setLog((l) => [...l, `[${eventTimestamp()}] ${s}`])
	const reset = () => {
		setFlying(false)
		setProg(0)
		setLog([])
	}

	useEffect(() => {
		if (!flying) return
		const h = setTimeout(() => {
			if (prog >= 1) {
				setFlying(false)
				add('STATE: Mission COMPLETED (simulated)')
			} else setProg(Math.min(1, prog + 0.025))
		}, 120)
		return () => clearTimeout(h)
	}, [flying, prog])

	const run = () => {
		reset()
		add('INFO: JWT authentication verified')
		add(`INFO: Fetching ${m.id}`)
		add(`INFO: Wind ${wind} km/h`)
		if (!go)
			return add(
				windy ? 'DENIED: wind above 35 km/h' : 'DENIED: route crosses restricted zone',
			)
		add('CHECK: Geofence clear')
		add('STATE: IN_FLIGHT')
		setFlying(true)
	}
	const show = (i: number) => tab === i

	return (
		<>
			<PageHeader
				file="projects / utm_traffic_management.sh"
				title="05 / UTM System - UAV Traffic Management"
				description={t(
					'A backend-oriented UAV traffic management concept with mission workflows, geospatial constraints and safety checks.',
					'Концепция системы управления воздушным движением БПЛА: миссии, геопространственные ограничения и проверки безопасности',
				)}
				meta={
					<>
						{['Go backend', 'Mission control', 'Geospatial data', 'Safety rules'].map(
							(x) => (
								<span className="tag" key={x}>
									{x}
								</span>
							),
						)}
					</>
				}
			/>
			<Tabs
				id="utm"
				label="UTM project sections"
				items={tabs}
				value={tab}
				onChange={setTab}
			/>

			{show(0) && (
				<section
					className="win"
					id="utm-panel-0"
					role="tabpanel"
					aria-labelledby="utm-tab-0"
				>
					<h4>System architecture &amp; geospatial data pipeline</h4>
					<div className="arch">
						<div>
							<b>UAV Operators</b>
						</div>
						<i>→</i>
						<div>
							<b>Go / Fiber REST API</b>
						</div>
						<i>⇄</i>
						<div>
							<b>JWT Auth</b>
							<b>PostgreSQL: missions &amp; zones</b>
							<b>Weather data</b>
						</div>
						<i>⇄</i>
						<div>
							<b>Leaflet Map</b>
						</div>
					</div>
					<Architecture
						title="Mission planning and airspace safety pipeline"
						summary="The UTM backend acts as the control plane for UAV operators and missions. It combines authenticated API access, persisted mission and geofence data, external weather context and a geospatial frontend to evaluate whether a planned route can proceed."
						layers={[
							{
								name: 'Operator client',
								role: 'Mission input',
								detail: 'An operator creates or selects a mission, specifies route waypoints and submits operational parameters through the web interface.',
							},
							{
								name: 'Go / Fiber API',
								role: 'Application boundary',
								detail: 'REST handlers authenticate requests, validate payloads and coordinate mission, operator and safety services. Middleware enforces access rules before business logic runs.',
							},
							{
								name: 'Mission and geofence services',
								role: 'Domain validation',
								detail: 'Services load mission state, inspect waypoint geometry and compare planned paths with restricted airspace zones before approval.',
							},
							{
								name: 'PostgreSQL',
								role: 'Persistent operational state',
								detail: 'Stores operators, missions, route metadata and restricted-zone definitions so mission decisions can be reproduced and audited.',
							},
							{
								name: 'Weather integration',
								role: 'External safety signal',
								detail: 'Weather conditions are evaluated against operational thresholds. A failed safety check changes the mission decision to NO-GO.',
							},
							{
								name: 'Map and telemetry UI',
								role: 'Operator feedback',
								detail: 'Leaflet-based views render waypoints, routes and restricted zones; mission status and simulated telemetry communicate the current execution state.',
							},
						]}
						decisions={[
							'Authenticate operators before allowing mission mutations.',
							'Evaluate geofences and weather before approving a route.',
							'Persist mission state independently from transient map presentation.',
							'Keep the current demo telemetry explicitly simulated.',
						]}
					/>
				</section>
			)}

			{tab === 2 && (
				<section
					className="win"
					id="utm-panel-2"
					role="tabpanel"
					aria-labelledby="utm-tab-2"
				>
					<h4>Geospatial &amp; safety map</h4>
					<div className="map-panel">
						<div className="map-legend">
							<span>
								<i className="legend-route" /> Planned route
							</span>
							<span>
								<i className="legend-zone" /> Restricted zone
							</span>
							<span>
								<i className="legend-point" /> Waypoint
							</span>
						</div>
						<svg
							className="map"
							viewBox="0 0 460 300"
							role="img"
							aria-label={`Safety map for ${m.id}`}
						>
							{Array.from({ length: 14 }, (_, i) => (
								<path
									key={i}
									className="road"
									d={`M${i * 36} 0 L${i * 36 - 60} 300 M0 ${i * 24} L460 ${i * 24 + 30}`}
								/>
							))}
							{zones.map(([a, b, w, h], i) => (
								<g key={i}>
									<rect className="zone" x={a} y={b} width={w} height={h} />
									<text x={a + 6} y={b + h / 2}>
										NO-FLY {'AB'[i]}
									</text>
								</g>
							))}
							<polyline className="route" points={m.pts.join(' ')} />
							{m.pts.map(([a, b], i) => (
								<g key={i}>
									<circle cx={a} cy={b} r="5" />
									<text x={a + 8} y={b - 8}>
										WP-0{i + 1}
									</text>
								</g>
							))}
							<text className="drone" x={x} y={y}>
								✈
							</text>
						</svg>
					</div>
					<div className="grid two map-meta">
						<div className="kv">
							<b>Selected mission</b>
							<code>{m.id}</code>
							<code>Area: {m.area}</code>
							<code>Route: {m.km.toFixed(1)} km</code>
						</div>
						<div className={'quorum' + (go ? '' : ' no')}>
							{windy
								? 'NO-GO: STRONG WIND'
								: blocked
									? 'NO-GO: RESTRICTED ZONE'
									: 'AIRSPACE STATUS: CLEAR'}
							<p>Wind: {wind} km/h · Safety limit: 35 km/h</p>
							<button className="btn" onClick={() => setTab(1)}>
								Open mission controls →
							</button>
						</div>
					</div>
				</section>
			)}

			{tab === 1 && (
				<section
					className="win"
					id="utm-panel-1"
					role="tabpanel"
					aria-labelledby="utm-tab-1"
				>
					<h4>Interactive simulation: flight mission control</h4>
					<div className="sim">
						<div>
							<h5>1. Active missions directory</h5>
							{missions.map((v, i) => (
								<button
									className="op"
									aria-pressed={sel === i}
									key={v.id}
									onClick={() => {
										reset()
										setSel(i)
									}}
								>
									0{i + 1} {v.id}
									<span>{v.area}</span>
								</button>
							))}
							<h5>2. Flight mission specs</h5>
							<div className="kv">
								<code>UAV: Quad-rotor • Operator: Egor S.</code>
								<code>
									Waypoints: {m.pts.length} • Route: {m.km} km
								</code>
								<code>Altitude: 120 m AGL max</code>
							</div>
							<h5>3. Weather overlay (simulated)</h5>
							<label>
								Wind: {wind} km/h
								<input
									className="slider"
									type="range"
									min="0"
									max="60"
									value={wind}
									onChange={(e) => {
										reset()
										setWind(+e.target.value)
									}}
								/>
							</label>
							<div className={'quorum' + (go ? '' : ' no')}>
								{windy
									? 'NO-GO: STRONG WIND'
									: blocked
										? 'NO-GO: RESTRICTED ZONE'
										: 'WEATHER & AIRSPACE: GO'}
							</div>
							<div className="row">
								<button
									className="btn fill wide-btn"
									disabled={flying}
									onClick={run}
								>
									SIMULATE MISSION →
								</button>
							</div>
						</div>
						<div>
							<h5>5. Geospatial map preview (simulated)</h5>
							<svg
								className="map"
								viewBox="0 0 460 300"
								role="img"
								aria-label={`Route of ${m.id}`}
							>
								{Array.from({ length: 14 }, (_, i) => (
									<path
										key={i}
										className="road"
										d={`M${i * 36} 0 L${i * 36 - 60} 300 M0 ${i * 24} L460 ${i * 24 + 30}`}
									/>
								))}
								{zones.map(([a, b, w, h], i) => (
									<g key={i}>
										<rect className="zone" x={a} y={b} width={w} height={h} />
										<text x={a + 6} y={b + h / 2}>
											NO-FLY {'AB'[i]}
										</text>
									</g>
								))}
								<polyline className="route" points={m.pts.join(' ')} />
								{m.pts.map(([a, b], i) => (
									<g key={i}>
										<circle cx={a} cy={b} r="5" />
										<text x={a + 8} y={b - 8}>
											WP-0{i + 1}
										</text>
									</g>
								))}
								<text className="drone" x={x} y={y}>
									✈
								</text>
							</svg>
							<h5>6. Flight telemetry status</h5>
							<div className="kv" aria-live="polite">
								<code>
									State:{' '}
									{flying ? 'IN PROGRESS' : prog >= 1 ? 'COMPLETED' : 'STANDBY'}
								</code>
								<code>
									Distance: {(m.km * prog).toFixed(1)} / {m.km} km
								</code>
								<code>
									Position (grid): {x.toFixed(0)}, {y.toFixed(0)}
								</code>
								<div className="meter">
									<i style={{ width: `${prog * 100}%` }} />
								</div>
							</div>
						</div>
					</div>
				</section>
			)}

			<div className={tab === 1 ? 'grid two' : ''}>
				{tab === 1 && (
					<section className="win">
						<h4>Live simulation log</h4>
						<pre>{log.join('\n') || '> waiting for mission…'}</pre>
					</section>
				)}
				{show(3) && (
					<section
						className="win"
						id="utm-panel-3"
						role="tabpanel"
						aria-labelledby="utm-tab-3"
					>
						<h4>Go / Fiber routes (illustrative)</h4>
						<pre>{api}</pre>
					</section>
				)}
			</div>
			<div className="status">
				<code>
					PROJECT STATUS: BACKEND PROTOTYPE • STACK: GO / FIBER / POSTGRESQL / LEAFLET •
					SIMULATED ENVIRONMENT
				</code>
			</div>
		</>
	)
}

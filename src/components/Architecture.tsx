import type { ReactNode } from 'react'

export type ArchitectureLayer = { name: string; role: string; detail: string }
export type ArchitectureProps = {
	title: string
	summary: string
	layers: ArchitectureLayer[]
	decisions: string[]
	footer?: ReactNode
}

/** Consistent architecture documentation block shared by all project case studies. */
export function Architecture({ title, summary, layers, decisions, footer }: ArchitectureProps) {
	return (
		<section className="architecture-doc" aria-label={`${title} architecture`}>
			<div className="architecture-heading">
				<div>
					<code>// SYSTEM DESIGN</code>
					<h3>{title}</h3>
				</div>
				<span className="tag">ARCHITECTURE NOTES</span>
			</div>
			<p>{summary}</p>
			<ol className="architecture-layers">
				{layers.map((layer, index) => (
					<li className="architecture-layer" key={`${index}-${layer.name}`}>
						<div className="architecture-index">
							{String(index + 1).padStart(2, '0')}
						</div>
						<div>
							<h4>{layer.name}</h4>
							<b>{layer.role}</b>
							<p>{layer.detail}</p>
						</div>
					</li>
				))}
			</ol>
			<div className="architecture-decisions">
				<h4>DESIGN DECISIONS</h4>
				<ul>
					{decisions.map((item) => (
						<li key={item}>{item}</li>
					))}
				</ul>
			</div>
			{footer}
		</section>
	)
}

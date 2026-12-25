import type { KeyboardEvent, ReactNode } from 'react'

export type TabItem = string | { id: string; label: string; disabled?: boolean }

/** Shared page heading used by every route. */
export function PageHeader({
	file,
	title,
	description,
	meta,
}: {
	file: string
	title: ReactNode
	description?: ReactNode
	meta?: ReactNode
}) {
	return (
		<header className="head">
			<code>&gt; {file}</code>
			<h1>{title}</h1>
			{description && <p className="wide">{description}</p>}
			{meta && <div className="row caps">{meta}</div>}
		</header>
	)
}

/** Accessible, keyboard-operable tab navigation shared by project workspaces. */
export function Tabs({
	id,
	label,
	items,
	value,
	onChange,
}: {
	id: string
	label: string
	items: TabItem[]
	value: number
	onChange: (index: number) => void
}) {
	const keyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
		const enabled = items
			.map((item, i) => ({ item, i }))
			.filter((x) => typeof x.item === 'string' || !x.item.disabled)
			.map((x) => x.i)
		const current = enabled.indexOf(index)
		let next = current
		if (event.key === 'ArrowRight') next = (current + 1) % enabled.length
		else if (event.key === 'ArrowLeft') next = (current - 1 + enabled.length) % enabled.length
		else if (event.key === 'Home') next = 0
		else if (event.key === 'End') next = enabled.length - 1
		else return
		event.preventDefault()
		const target = enabled[next]
		onChange(target)
		requestAnimationFrame(() => document.getElementById(`${id}-tab-${target}`)?.focus())
	}
	return (
		<div className="tabs" role="tablist" aria-label={label}>
			{items.map((item, index) => {
				const text = typeof item === 'string' ? item : item.label
				const disabled = typeof item === 'string' ? false : !!item.disabled
				return (
					<button
						key={typeof item === 'string' ? item : item.id}
						id={`${id}-tab-${index}`}
						type="button"
						role="tab"
						aria-selected={value === index}
						aria-controls={`${id}-panel-${index}`}
						aria-disabled={disabled || undefined}
						disabled={disabled}
						tabIndex={value === index ? 0 : -1}
						onKeyDown={(event) => keyDown(event, index)}
						onClick={() => onChange(index)}
					>
						{text}
					</button>
				)
			})}
		</div>
	)
}

/** Consistent terminal rendering; content remains text, never injected HTML. */
export function Terminal({
	children,
	empty = '> waiting for events…',
	live = false,
	className = '',
}: {
	children: string
	empty?: string
	live?: boolean
	className?: string
}) {
	return (
		<pre
			className={`log terminal ${className}`.trim()}
			aria-live={live ? 'polite' : undefined}
			aria-atomic={live || undefined}
		>
			{children || empty}
		</pre>
	)
}

export function StatusPill({
	state,
	children,
}: {
	state: 'success' | 'warning' | 'error' | 'neutral'
	children: ReactNode
}) {
	return (
		<span className={`status-pill status-${state}`}>
			<i aria-hidden="true" />
			{children}
		</span>
	)
}

export function TagList({ items, className = '' }: { items: string[]; className?: string }) {
	return (
		<div className={`row ${className}`.trim()}>
			{items.map((item) => (
				<span className="tag" key={item}>
					{item}
				</span>
			))}
		</div>
	)
}

export { Architecture } from './Architecture'
export type { ArchitectureLayer, ArchitectureProps } from './Architecture'

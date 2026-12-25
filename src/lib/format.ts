/** Format a timestamp for terminal/event-log output using a stable 24-hour clock. */
export function eventTimestamp(date = new Date()): string {
	return date.toLocaleTimeString('en-GB', { hour12: false })
}

/** Convert user-entered decimal token amounts to base units without floating point. */
export function decimalToUnits(value: string, decimals = 6): bigint | null {
	const normalized = value.trim()
	if (!/^(?:0|[1-9]\d*)(?:\.\d*)?$/.test(normalized)) return null
	const [whole, fraction = ''] = normalized.split('.')
	if (fraction.length > decimals) return null
	return (
		BigInt(whole) * 10n ** BigInt(decimals) +
		BigInt((fraction + '0'.repeat(decimals)).slice(0, decimals) || '0')
	)
}

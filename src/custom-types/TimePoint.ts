/** A time point that a baseline refers to. */
export type TimePoint =
	| { type: 'timestamp'; timestamp: number }
	| { type: 'revision'; revision: string }
	| { type: 'baseline'; name: string };

/** @return The time point of the URL form `<type>:<value>`, or `null` for any other string. */
export function parseTimePoint(value: string): TimePoint | null {
	const separator = value.indexOf(':');
	if (separator < 0) {
		return null;
	}
	const kind = value.slice(0, separator);
	const argument = value.slice(separator + 1);
	if (kind === 'timestamp' && /^\d+$/.test(argument)) {
		return { type: 'timestamp', timestamp: Number(argument) };
	}
	if (kind === 'revision' && argument !== '') {
		return { type: 'revision', revision: argument };
	}
	if (kind === 'baseline' && argument !== '') {
		return { type: 'baseline', name: argument };
	}
	return null;
}

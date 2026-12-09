const LABELS = ['note action', 'toggle menu property', 'cover directory summary', 'index tree active', 'count baseline category', 'request status', 'style', 'event', 'dashboard', 'section dashboard', 'location', 'flag sort'];

/** Scope rule icon project warning. */
export function c2368(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 32) {
			result = result.slice(0, 6) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(' ');
}

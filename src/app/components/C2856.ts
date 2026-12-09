const LABELS = ['clock tree column', 'baseline context', 'data input', 'stage summary default', 'severity limit request', 'location category', 'project format server', 'card issue', 'event', 'trend size address'];

/** Layout index parent. */
export function c2856(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 58) {
			result = result.slice(0, 9) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('/');
}

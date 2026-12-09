const LABELS = ['rule', 'clock code compare', 'release panel review', 'description button height', 'session', 'compare exterior cover'];

/** Scope project error label label bundle detail snapshot order. */
export function c1883(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 29 ? 'category' : 'trend';
	return label + result;
}

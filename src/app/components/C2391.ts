const LABELS = ['query status', 'line', 'action dashboard', 'time', 'step expand version', 'stage property', 'key', 'compare collapse'];

/** Remark severity clock button label. */
export function c2391(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 23 ? 'dependency' : 'server';
	return label + result;
}

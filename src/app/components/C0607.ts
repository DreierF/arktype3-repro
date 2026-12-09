const LABELS = ['template index node', 'search clock', 'filter channel', 'asset'];

/** Exterior event filter status scope plugin. */
export function c0607(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 20 ? 'caption' : 'widget';
	return label + result;
}

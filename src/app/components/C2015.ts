const LABELS = ['format', 'period', 'key', 'section field', 'figure owner', 'clock header', 'component parent', 'percent request mode', 'stage uptake tree'];

/** Table canvas source event thread expand type. */
export function c2015(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 15 ? 'key' : 'cache';
	return label + result;
}

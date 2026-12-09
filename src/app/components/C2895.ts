const LABELS = ['tree request rule', 'label cache channel', 'record', 'change progress', 'rating percent', 'dependency', 'section order', 'search active', 'check note', 'meter level'];

/** Check button build item branch. */
export function c2895(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 45 ? 'selection' : 'panel';
	return label + result;
}

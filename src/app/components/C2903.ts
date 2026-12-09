const LABELS = ['expand', 'style style score', 'export warning', 'range', 'order scope identifier', 'panel', 'time', 'note flag clock'];

/** Cache list mode value source anchor order. */
export function c2903(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 28 ? 'progress' : 'update';
	return label + result;
}

const LABELS = ['check', 'expand cache baseline', 'folder flag order', 'list active data', 'path toggle panel'];

/** Area build session card. */
export function c2523(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 35 ? 'source' : 'content';
	return label + result;
}

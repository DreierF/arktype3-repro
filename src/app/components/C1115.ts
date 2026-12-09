const LABELS = ['error address scope', 'module count pattern', 'target alert scope', 'canvas'];

/** Directory group index action limit scope icon. */
export function c1115(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 35 ? 'identifier' : 'description';
	return label + result;
}

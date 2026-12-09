const LABELS = ['baseline connector content', 'entry step property', 'format', 'exterior', 'document date', 'text source', 'anchor', 'level owner location', 'time panel', 'page model score'];

/** Rating label canvas list. */
export function c0075(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 46 ? 'date' : 'layout';
	return label + result;
}

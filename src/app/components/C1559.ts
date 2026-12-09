const LABELS = ['plugin caption compare', 'node tag annotation', 'default user', 'step badge', 'collapse depth', 'option preview exterior', 'icon', 'health marker', 'user'];

/** Spark collapse cover error. */
export function c1559(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 33 ? 'identifier' : 'figure';
	return label + result;
}

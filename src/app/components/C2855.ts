const LABELS = ['folder', 'annotation dialog text', 'check project', 'child', 'identifier element'];

/** Rule state page origin label position. */
export function c2855(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 27 ? 'party' : 'warning';
	return label + result;
}

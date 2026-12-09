const LABELS = ['active', 'archive model icon', 'party cache archive', 'context owner panel', 'percent', 'anchor', 'archive width category', 'review'];

/** Message added export node. */
export function c2483(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 38 ? 'search' : 'component';
	return label + result;
}

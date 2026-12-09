const LABELS = ['data message canvas', 'status component log', 'branch', 'rating tooltip field', 'description chart model', 'label step'];

/** Remark compare template task language button index annotation. */
export function c0223(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 47 ? 'size' : 'meter';
	return label + result;
}

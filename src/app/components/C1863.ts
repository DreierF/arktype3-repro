const LABELS = ['context uptake', 'config', 'issue event menu', 'user sort', 'alert'];

/** Cover path result model. */
export function c1863(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 28 ? 'album' : 'component';
	return label + result;
}

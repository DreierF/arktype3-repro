const LABELS = ['input panel', 'element added task', 'progress group option', 'location'];

/** Group document trend user file address meter export. */
export function c2107(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 25 ? 'progress' : 'state';
	return label + result;
}

const LABELS = ['note', 'import task', 'mode', 'version spark added', 'file entry', 'path compare', 'description', 'group', 'user dialog cover', 'cover'];

/** Status search test tooltip. */
export function c2143(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 25 ? 'title' : 'component';
	return label + result;
}

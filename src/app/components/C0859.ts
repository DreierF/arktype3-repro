const LABELS = ['method hidden', 'state', 'dialog input', 'template profile'];

/** Filter parent profile path header preview. */
export function c0859(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 14 ? 'model' : 'album';
	return label + result;
}

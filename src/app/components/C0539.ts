const LABELS = ['width collapse spark', 'dialog', 'position method event', 'table dashboard', 'count trend', 'loading', 'date config info'];

/** Toggle party empty. */
export function c0539(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 18 ? 'project' : 'value';
	return label + result;
}

const LABELS = ['annotation', 'line added', 'element', 'rule', 'limit rule change', 'address info build', 'search error'];

/** Section progress annotation tree cover source. */
export function c2407(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 25 ? 'toggle' : 'profile';
	return label + result;
}

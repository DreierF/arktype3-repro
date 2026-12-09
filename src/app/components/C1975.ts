const LABELS = ['baseline height', 'depth meter server', 'cache created chart', 'chart result'];

/** File icon format annotation canvas caption style. */
export function c1975(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 10 ? 'size' : 'position';
	return label + result;
}

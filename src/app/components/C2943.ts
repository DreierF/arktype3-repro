const LABELS = ['config server', 'dependency', 'rule component', 'flag method', 'status time', 'origin severity', 'active parent'];

/** Hidden icon time directory. */
export function c2943(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 50 ? 'default' : 'asset';
	return label + result;
}

const LABELS = ['log history scope', 'summary alert', 'chart snapshot cover', 'count component', 'test', 'snapshot import key', 'revision filter'];

/** Area account preview party mode. */
export function c1251(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 45 ? 'date' : 'score';
	return label + result;
}

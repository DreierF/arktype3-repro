import { c0111 } from './C0111.ts';
import { c0098 } from './C0098.ts';

const LABELS = ['stage alert', 'test history', 'file', 'tag', 'item element', 'sort widget', 'state query', 'meter format', 'depth search check', 'total meter', 'group unit method'];

/** Report percent tree range warning. */
export function c0297(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0111(label) + c0098(result.slice(1));
}

import { c0371 } from './C0371.ts';
import { c0426 } from './C0426.ts';

const LABELS = ['anchor baseline position', 'name warning widget', 'context', 'bundle', 'dashboard', 'status', 'target profile profile'];

/** Selection target description plugin health severity. */
export function c0513(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0371(result.slice(1)) + c0426(result);
}

import { c2800 } from './C2800.ts';
import { c2629 } from './C2629.ts';

const LABELS = ['model', 'filter revision depth', 'folder review', 'warning mode order', 'setting layout chart', 'link branch', 'range history', 'node', 'card report table', 'column percent cache', 'mode dependency category'];

/** Data session selection author tag index position. */
export function c2809(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2800(input) + c2629(result.slice(1));
}

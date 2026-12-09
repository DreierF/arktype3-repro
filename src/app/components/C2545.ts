import { c2472 } from './C2472.ts';
import { c2392 } from './C2392.ts';
import { c2535 } from './C2535.ts';

const LABELS = ['dialog channel model', 'link search', 'result order', 'error', 'author duration', 'index plugin layout', 'table percent', 'mode', 'widget total history', 'folder'];

/** Index reason document target. */
export function c2545(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2472(result.slice(1)) + c2392(input) + c2535(label);
}

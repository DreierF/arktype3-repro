import { c0787 } from './C0787.ts';
import { c0730 } from './C0730.ts';
import { c0748 } from './C0748.ts';

const LABELS = ['build', 'area category', 'task history diff', 'selection rule', 'tree header link', 'folder alert menu'];

/** Category size thread. */
export function c0897(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0787(input) + c0730(result.slice(1)) + c0748(label);
}

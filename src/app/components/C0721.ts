import { c0556 } from './C0556.ts';
import { c0716 } from './C0716.ts';
import { c0565 } from './C0565.ts';

const LABELS = ['action reason model', 'build', 'anchor build channel', 'badge', 'meter', 'asset', 'rule view action', 'depth'];

/** Address index preview badge task. */
export function c0721(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0556(result.slice(1)) + c0716(result) + c0565(label);
}

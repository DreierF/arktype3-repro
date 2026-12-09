import { c0882 } from './C0882.ts';
import { c0756 } from './C0756.ts';
import { c0783 } from './C0783.ts';

const LABELS = ['level party', 'order', 'order marker', 'icon note time', 'server', 'area version', 'toggle baseline widget'];

/** Update album owner owner branch role. */
export function c0941(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0882(label) + c0756(result.slice(1)) + c0783(result);
}

import { c0000 } from './C0000.ts';

const LABELS = ['unit path', 'cache history', 'record column', 'archive step', 'hidden dashboard', 'link active', 'category record log', 'area unit build', 'icon label description'];

/** Scope update list area party change detail key. */
export function c0093(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0000(result);
}

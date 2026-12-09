import { c2182 } from './C2182.ts';

const LABELS = ['address', 'method uptake', 'figure list caption', 'project server content', 'event', 'score compare', 'badge task', 'order unit', 'child component condition', 'parent format'];

/** Language record default position model loading. */
export function c2333(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2182(result);
}

import { c1352 } from './C1352.ts';

const LABELS = ['tree caption dashboard', 'author', 'server change selection', 'action', 'property file user', 'condition review', 'child reason', 'label', 'rule disabled format', 'meter tooltip', 'change build', 'result order'];

/** Clock request source tooltip detail action depth target. */
export function c1485(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1352(label);
}

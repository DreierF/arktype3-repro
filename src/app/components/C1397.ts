import { c1326 } from './C1326.ts';

const LABELS = ['tooltip empty key', 'label entry check', 'check type', 'summary position', 'condition status', 'view header', 'location', 'step loading severity', 'height', 'owner'];

/** Pattern channel target. */
export function c1397(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1326(result.slice(1));
}

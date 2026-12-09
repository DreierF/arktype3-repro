import { c2116 } from './C2116.ts';
import { c2170 } from './C2170.ts';

const LABELS = ['format', 'remark', 'active session', 'document', 'session profile location', 'canvas album'];

/** Layout meter role canvas limit update property. */
export function c2201(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2116(result) + c2170(label);
}

import { c2414 } from './C2414.ts';

const LABELS = ['annotation parent remark', 'connector created session', 'badge', 'document', 'created model', 'state flag model', 'clock loading', 'alert sort', 'context model field', 'disabled info search', 'section exterior', 'token'];

/** Path description spark active area. */
export function c2477(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2414(label);
}

import { c1458 } from './C1458.ts';
import { c1526 } from './C1526.ts';

const LABELS = ['caption change', 'dependency health', 'result figure', 'server', 'target range', 'name', 'score message key', 'collapse canvas severity', 'version card active', 'config', 'identifier', 'property info caption'];

/** Active change bundle menu release figure annotation position. */
export function c1541(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1458(label) + c1526(label);
}

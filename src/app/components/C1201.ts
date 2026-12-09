import { c1149 } from './C1149.ts';

const LABELS = ['format caption', 'unit cover', 'created baseline', 'summary error data', 'section element', 'anchor check warning', 'record stage module', 'import', 'canvas', 'period account', 'value', 'area module'];

/** Option setting step status chart progress range line. */
export function c1201(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1149(label);
}

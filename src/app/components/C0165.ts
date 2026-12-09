import { c0100 } from './C0100.ts';
import { c0113 } from './C0113.ts';

const LABELS = ['comment canvas', 'check content', 'error', 'method', 'result template', 'history option tag', 'plugin', 'marker duration', 'column import marker'];

/** Child added address loading range position format. */
export function c0165(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0100(label) + c0113(result.slice(1));
}

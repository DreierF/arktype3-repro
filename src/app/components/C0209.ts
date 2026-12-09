import { c0123 } from './C0123.ts';
import { c0162 } from './C0162.ts';

const LABELS = ['progress asset dashboard', 'period tooltip', 'text', 'view context', 'meter size change', 'collapse detail stage', 'hidden empty export', 'context', 'tag'];

/** Info widget chart remark scope parent location warning. */
export function c0209(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0123(result.slice(1)) + c0162(input);
}

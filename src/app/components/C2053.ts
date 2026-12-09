import { c1876 } from './C1876.ts';

const LABELS = ['tree line', 'check', 'category query report', 'module height', 'alert warning revision', 'config node record', 'project import', 'list layout child', 'user'];

/** Marker role context editor diff export. */
export function c2053(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1876(label);
}

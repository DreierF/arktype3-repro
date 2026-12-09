import { c0993 } from './C0993.ts';

const LABELS = ['project', 'language history expand', 'state link annotation', 'asset dashboard', 'address', 'item style', 'size', 'query', 'health row progress', 'state', 'rule author period'];

/** Toggle editor address value identifier option period card. */
export function c1161(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0993(label);
}

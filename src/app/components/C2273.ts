import { c2188 } from './C2188.ts';

const LABELS = ['language option empty', 'layout code clock', 'account', 'anchor', 'description index section', 'build method', 'owner'];

/** Percent check bundle depth time height status. */
export function c2273(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2188(result.slice(1));
}

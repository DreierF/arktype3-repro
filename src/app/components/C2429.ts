import { c2412 } from './C2412.ts';

const LABELS = ['flag', 'count info dashboard', 'toggle hidden hidden', 'module asset', 'content format content', 'depth', 'exterior active layout', 'score directory', 'group'];

/** Stage option path level file path type tag. */
export function c2429(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2412(result);
}

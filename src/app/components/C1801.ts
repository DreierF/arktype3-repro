import { c1745 } from './C1745.ts';
import { c1693 } from './C1693.ts';
import { c1708 } from './C1708.ts';

const LABELS = ['party', 'editor build flag', 'branch duration rating', 'code header scope', 'height cover category', 'user account', 'position', 'snapshot limit figure', 'count range', 'address style', 'dependency'];

/** Data uptake period alert. */
export function c1801(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1745(result) + c1693(result.slice(1)) + c1708(label);
}

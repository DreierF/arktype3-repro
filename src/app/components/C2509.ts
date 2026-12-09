import { c2495 } from './C2495.ts';
import { c2370 } from './C2370.ts';

const LABELS = ['release project', 'uptake report area', 'collapse config created', 'row comment remark', 'party', 'change history rating', 'build', 'state action', 'state toggle'];

/** Export badge value meter active caption. */
export function c2509(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2495(result) + c2370(result.slice(1));
}

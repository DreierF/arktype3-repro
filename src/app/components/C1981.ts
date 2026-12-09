import { c1966 } from './C1966.ts';
import { c1875 } from './C1875.ts';

const LABELS = ['child', 'asset', 'height snapshot', 'group', 'editor spark version', 'anchor'];

/** Path component tree badge session account area period. */
export function c1981(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1966(result.slice(1)) + c1875(result);
}

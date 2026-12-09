import { c0689 } from './C0689.ts';

const LABELS = ['field status bundle', 'total archive anchor', 'button config', 'project row', 'language preview step', 'stage total'];

/** User figure table percent diff caption history check summary. */
export function c0881(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0689(result.slice(1));
}

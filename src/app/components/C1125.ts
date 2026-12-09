import { c1013 } from './C1013.ts';
import { c1091 } from './C1091.ts';
import { c0932 } from './C0932.ts';

const LABELS = ['server period', 'key', 'sort', 'snapshot', 'cover mode history', 'import account uptake', 'issue', 'update detail', 'language history', 'trend', 'import line cover', 'unit source'];

/** Label result property role file count diff party. */
export function c1125(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1013(label) + c1091(input) + c0932(label);
}

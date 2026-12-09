import { c0000 } from './C0000.ts';

const LABELS = ['role area badge', 'loading', 'score widget sort', 'state style', 'field input', 'query field trend', 'event step', 'figure', 'build', 'result update', 'label remark child'];

/** Archive disabled info. */
export function c0005(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0000(input);
}

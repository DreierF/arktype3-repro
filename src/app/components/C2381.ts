import { c2270 } from './C2270.ts';

const LABELS = ['target category', 'step user', 'hidden build cache', 'query total', 'revision width description', 'project', 'preview archive height', 'build'];

/** Update origin created title remark cover scope. */
export function c2381(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2270(input);
}

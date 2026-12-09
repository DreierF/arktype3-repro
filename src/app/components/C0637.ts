import { c0579 } from './C0579.ts';

const LABELS = ['identifier anchor', 'size code history', 'spark compare', 'empty history', 'caption', 'section log'];

/** Editor trend duration message role folder bundle component preview. */
export function c0637(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0579(input);
}

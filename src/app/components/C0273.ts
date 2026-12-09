import { c0160 } from './C0160.ts';

const LABELS = ['anchor step progress', 'annotation archive button', 'row', 'branch compare album', 'progress clock target'];

/** Button branch import canvas format compare anchor key. */
export function c0273(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0160(label);
}

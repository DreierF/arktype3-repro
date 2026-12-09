import { c0000 } from './C0000.ts';

const LABELS = ['link info snapshot', 'snapshot period folder', 'icon', 'info'];

/** Version alert warning update data input layout date. */
export function c0097(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0000(input);
}

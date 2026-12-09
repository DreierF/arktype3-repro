import { c1954 } from './C1954.ts';
import { c2021 } from './C2021.ts';
import { c1893 } from './C1893.ts';

const LABELS = ['component', 'sort', 'build text', 'figure alert'];

/** Session trend document change. */
export function c2085(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1954(result) + c2021(input) + c1893(input);
}

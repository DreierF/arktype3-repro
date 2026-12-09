import { c1814 } from './C1814.ts';
import { c1808 } from './C1808.ts';

const LABELS = ['language profile result', 'alert party', 'created condition', 'input parent description', 'view connector disabled'];

/** Time document pattern layout thread spark. */
export function c1873(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1814(result.slice(1)) + c1808(label);
}

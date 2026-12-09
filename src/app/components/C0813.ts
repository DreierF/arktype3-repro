import { c0637 } from './C0637.ts';
import { c0686 } from './C0686.ts';
import { c0663 } from './C0663.ts';

const LABELS = ['party preview date', 'archive', 'mode line', 'range change file', 'menu', 'model option'];

/** Row total remark trend child type index. */
export function c0813(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0637(input) + c0686(result.slice(1)) + c0663(result.slice(1));
}

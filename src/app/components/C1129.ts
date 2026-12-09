import { c1033 } from './C1033.ts';
import { c1008 } from './C1008.ts';
import { c1091 } from './C1091.ts';

const LABELS = ['config title', 'version', 'check time option', 'tooltip'];

/** Update channel filter compare depth reason. */
export function c1129(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1033(result.slice(1)) + c1008(label) + c1091(result);
}

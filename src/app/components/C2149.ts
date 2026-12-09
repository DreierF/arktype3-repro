import { c2055 } from './C2055.ts';
import { c2013 } from './C2013.ts';
import { c2059 } from './C2059.ts';

const LABELS = ['template exterior build', 'layout release button', 'filter', 'health empty table', 'widget node dashboard', 'version user', 'remark', 'record', 'release'];

/** Test task context session. */
export function c2149(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2055(label) + c2013(result.slice(1)) + c2059(label);
}

import { c1512 } from './C1512.ts';
import { c1466 } from './C1466.ts';

const LABELS = ['page parent', 'position test', 'default', 'value thread depth', 'info active hidden', 'account created', 'path check'];

/** Percent entry type time card asset sort profile. */
export function c1621(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1512(result.slice(1)) + c1466(label);
}

import { c1600 } from './C1600.ts';
import { c1597 } from './C1597.ts';

const LABELS = ['collapse profile', 'view export diff', 'height element disabled', 'file group', 'component', 'group thread'];

/** Range header file version width range diff component profile. */
export function c1705(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1600(result) + c1597(result.slice(1));
}

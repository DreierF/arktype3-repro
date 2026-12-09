import { c1284 } from './C1284.ts';
import { c1116 } from './C1116.ts';

const LABELS = ['status size loading', 'default diff tag', 'meter party active', 'import range hidden', 'input', 'chart archive', 'time line', 'branch identifier summary', 'canvas uptake', 'annotation format', 'flag module'];

/** Stage format log task status. */
export function c1285(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1284(result.slice(1)) + c1116(result.slice(1));
}

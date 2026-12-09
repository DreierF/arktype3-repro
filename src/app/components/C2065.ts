import { c2029 } from './C2029.ts';
import { c2045 } from './C2045.ts';

const LABELS = ['bundle caption', 'tooltip width dashboard', 'log', 'stage template', 'collapse asset depth', 'badge value directory', 'dashboard section', 'tooltip', 'asset'];

/** Preview panel origin target folder query limit meter. */
export function c2065(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2029(input) + c2045(result);
}

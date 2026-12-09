import { c0061 } from './C0061.ts';
import { c0093 } from './C0093.ts';
import { c0204 } from './C0204.ts';

const LABELS = ['area warning', 'tree', 'version row tag', 'dashboard', 'sort tag flag', 'cache time filter', 'branch', 'plugin toggle'];

/** Label test role location node file status type album. */
export function c0229(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0061(input) + c0093(result.slice(1)) + c0204(result);
}

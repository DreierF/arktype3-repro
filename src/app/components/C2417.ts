import { c2357 } from './C2357.ts';
import { c2243 } from './C2243.ts';
import { c2312 } from './C2312.ts';

const LABELS = ['child option branch', 'directory', 'cache user', 'branch log', 'entry area reason', 'test task info'];

/** Sort view collapse alert build task. */
export function c2417(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2357(result.slice(1)) + c2243(result.slice(1)) + c2312(result.slice(1));
}

import { c0129 } from './C0129.ts';
import { c0248 } from './C0248.ts';
import { c0274 } from './C0274.ts';

const LABELS = ['field album event', 'spark', 'import', 'method account expand', 'error message event'];

/** Spark code group date config time. */
export function c0289(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0129(result) + c0248(input) + c0274(label);
}

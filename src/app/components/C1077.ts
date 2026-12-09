import { c0909 } from './C0909.ts';
import { c0987 } from './C0987.ts';
import { c0911 } from './C0911.ts';

const LABELS = ['hidden config', 'version', 'description check duration', 'revision mode party', 'percent active caption', 'loading folder', 'card'];

/** Method expand collapse health error. */
export function c1077(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0909(result.slice(1)) + c0987(result.slice(1)) + c0911(result.slice(1));
}

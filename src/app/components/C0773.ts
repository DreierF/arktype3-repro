import { c0684 } from './C0684.ts';
import { c0702 } from './C0702.ts';

const LABELS = ['album', 'duration height', 'query widget', 'token', 'layout'];

/** Release badge value view info. */
export function c0773(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0684(result.slice(1)) + c0702(result);
}

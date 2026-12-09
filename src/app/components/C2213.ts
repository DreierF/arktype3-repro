import { c2103 } from './C2103.ts';
import { c2164 } from './C2164.ts';

const LABELS = ['model setting review', 'history', 'page figure depth', 'import template uptake', 'owner order time', 'mode check'];

/** Origin profile loading log widget session method diff. */
export function c2213(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2103(result) + c2164(input);
}

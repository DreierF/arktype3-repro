import { c2683 } from './C2683.ts';
import { c2647 } from './C2647.ts';

const LABELS = ['release view', 'build cover row', 'location', 'version area', 'description', 'label child row', 'key', 'change session dialog', 'chart', 'disabled', 'asset record', 'spark'];

/** Code label period title. */
export function c2813(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c2683(input) + c2647(input);
}

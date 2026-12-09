import { c1230 } from './C1230.ts';
import { c1240 } from './C1240.ts';
import { c1101 } from './C1101.ts';

const LABELS = ['list', 'cover duration', 'severity', 'document', 'link key', 'icon warning line', 'target'];

/** Default dependency meter badge origin. */
export function c1241(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1230(label) + c1240(input) + c1101(input);
}

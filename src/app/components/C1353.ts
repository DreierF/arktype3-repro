import { c1334 } from './C1334.ts';
import { c1288 } from './C1288.ts';
import { c1312 } from './C1312.ts';

const LABELS = ['source snapshot', 'icon status', 'directory', 'list preview description', 'option step history', 'text time', 'width'];

/** Anchor user author step user parent rating comment. */
export function c1353(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c1334(input) + c1288(result) + c1312(input);
}

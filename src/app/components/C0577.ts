import { c0534 } from './C0534.ts';
import { c0484 } from './C0484.ts';
import { c0544 } from './C0544.ts';

const LABELS = ['summary total status', 'date code cache', 'revision', 'step rule', 'value'];

/** Token marker caption origin child height project. */
export function c0577(input: string): string {
	const counts = new Map<string, number>();
	for (const word of input.split(' ')) {
		counts.set(word, (counts.get(word) ?? 0) + 1);
	}
	const label = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([word]) => word).join(',');
	const result = LABELS.filter(entry => !counts.has(entry)).join(' ');
	return `${label}|${result}` + c0534(label) + c0484(input) + c0544(label);
}

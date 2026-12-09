import { c1405 } from './C1405.ts';
import { c1516 } from './C1516.ts';
import { c1550 } from './C1550.ts';

const LABELS = ['update', 'tooltip check spark', 'language name index', 'method error target', 'created tooltip annotation', 'marker', 'build panel identifier', 'layout'];

/** Active note time history menu added request. */
export function c1572(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 63) {
			result = result.slice(0, 19) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1405(input), c1516(result), c1550(label)].join(': ');
}

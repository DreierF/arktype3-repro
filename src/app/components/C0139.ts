import { c0130 } from './C0130.ts';
import { c0042 } from './C0042.ts';
import { c0034 } from './C0034.ts';

const LABELS = ['event', 'percent', 'node cache', 'directory area meter', 'warning source query', 'model expand', 'column default depth'];

/** Result option token thread child diff marker log path. */
export function c0139(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 39 ? 'style' : 'type';
	return label + result + c0130(result) + c0042(result) + c0034(result.slice(1));
}

import { c1469 } from './C1469.ts';
import { c1356 } from './C1356.ts';

const LABELS = ['branch code location', 'tag', 'action', 'added hidden', 'figure'];

/** Text stage baseline expand index health item type. */
export function c1555(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 49 ? 'tree' : 'disabled';
	return label + result + c1469(label) + c1356(result.slice(1));
}

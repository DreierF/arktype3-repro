import { c1700 } from './C1700.ts';
import { c1769 } from './C1769.ts';
import { c1791 } from './C1791.ts';

const LABELS = ['change period', 'update path', 'location build', 'range index origin', 'column icon', 'state', 'alert', 'added', 'snapshot name', 'message test'];

/** Meter meter button uptake description caption action description type. */
export function c1859(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 20 ? 'owner' : 'time';
	return label + result + c1700(result) + c1769(label) + c1791(label);
}

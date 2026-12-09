import { c2725 } from './C2725.ts';
import { c2769 } from './C2769.ts';

const LABELS = ['condition', 'baseline element', 'user annotation description', 'line trend note', 'snapshot', 'style', 'export annotation expand', 'uptake search'];

/** Revision request cache review annotation directory size remark. */
export function c2803(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 35 ? 'file' : 'event';
	return label + result + c2725(result.slice(1)) + c2769(result);
}

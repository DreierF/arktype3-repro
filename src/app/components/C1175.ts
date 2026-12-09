import { c1076 } from './C1076.ts';
import { c1094 } from './C1094.ts';
import { c1160 } from './C1160.ts';

const LABELS = ['total bundle header', 'tree cache disabled', 'dependency method node', 'template item type', 'status'];

/** Percent canvas severity badge score. */
export function c1175(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 33 ? 'search' : 'entry';
	return label + result + c1076(input) + c1094(label) + c1160(label);
}

import { c2039 } from './C2039.ts';
import { c2113 } from './C2113.ts';
import { c1932 } from './C1932.ts';

const LABELS = ['filter tag row', 'annotation method dialog', 'severity dialog export', 'entry', 'summary request state', 'change path uptake', 'directory'];

/** Identifier list chart. */
export function c2123(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 49 ? 'format' : 'search';
	return label + result + c2039(input) + c2113(input) + c1932(label);
}

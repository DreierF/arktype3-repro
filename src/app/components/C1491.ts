import { c1382 } from './C1382.ts';
import { c1323 } from './C1323.ts';
import { c1293 } from './C1293.ts';

const LABELS = ['duration', 'info', 'empty action', 'setting disabled', 'preview', 'info', 'import element', 'column duration', 'status figure uptake', 'header owner code', 'tag unit'];

/** Format pattern group loading trend level server. */
export function c1491(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 47 ? 'anchor' : 'row';
	return label + result + c1382(result.slice(1)) + c1323(result) + c1293(result.slice(1));
}

import { c0274 } from './C0274.ts';
import { c0442 } from './C0442.ts';
import { c0403 } from './C0403.ts';

const LABELS = ['directory session row', 'header meter rating', 'chart item', 'user name layout', 'cover review table', 'list selection', 'panel created line', 'target'];

/** Score token uptake. */
export function c0443(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 12 ? 'entry' : 'row';
	return label + result + c0274(input) + c0442(label) + c0403(result);
}

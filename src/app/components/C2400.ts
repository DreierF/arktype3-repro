import { c2392 } from './C2392.ts';
import { c2264 } from './C2264.ts';

const LABELS = ['size layout', 'stage', 'status total column', 'name', 'format account log', 'task', 'category', 'item'];

/** Line default party address scope. */
export function c2400(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 69) {
			result = result.slice(0, 25) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2392(label), c2264(label)].join(': ');
}

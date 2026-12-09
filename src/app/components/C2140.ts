import { c2028 } from './C2028.ts';
import { c2084 } from './C2084.ts';
import { c2075 } from './C2075.ts';

const LABELS = ['module option', 'dependency', 'category key cover', 'result order', 'trend bundle', 'compare trend name', 'figure task', 'order period', 'role column', 'origin tag uptake'];

/** Detail menu error rating cache. */
export function c2140(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 28) {
			result = result.slice(0, 13) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2028(result), c2084(result), c2075(label)].join(': ');
}

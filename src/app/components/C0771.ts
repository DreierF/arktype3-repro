import { c0585 } from './C0585.ts';
import { c0636 } from './C0636.ts';

const LABELS = ['date', 'task list', 'mode session', 'panel trend property', 'default', 'limit', 'context', 'rating clock label', 'message chart origin'];

/** Marker baseline node user build input. */
export function c0771(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 18 ? 'branch' : 'result';
	return label + result + c0585(result.slice(1)) + c0636(label);
}

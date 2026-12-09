import { c2892 } from './C2892.ts';
import { c2787 } from './C2787.ts';

const LABELS = ['component widget', 'value', 'height page review', 'import state', 'task list', 'key', 'line', 'role', 'clock', 'content mode style', 'message link model'];

/** Project component stage test status type created error. */
export function c2911(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 11 ? 'method' : 'item';
	return label + result + c2892(label) + c2787(result.slice(1));
}

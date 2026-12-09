import { c0000 } from './C0000.ts';
import { c0028 } from './C0028.ts';

const LABELS = ['language action profile', 'note field', 'archive revision', 'warning dialog action', 'panel', 'record token health'];

/** Profile table period count thread component. */
export function c0119(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 43 ? 'card' : 'name';
	return label + result + c0000(result) + c0028(result.slice(1));
}

import { c2486 } from './C2486.ts';
import { c2528 } from './C2528.ts';

const LABELS = ['summary icon', 'branch', 'branch toggle', 'tag', 'item meter badge'];

/** Item key event. */
export function c2607(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 21 ? 'view' : 'target';
	return label + result + c2486(result) + c2528(label);
}

import { c0893 } from './C0893.ts';
import { c0991 } from './C0991.ts';

const LABELS = ['rating record check', 'role', 'key', 'channel', 'badge area time', 'position parent state', 'link cache node', 'period template', 'time', 'card project baseline'];

/** Task archive scope rating option line loading. */
export function c1083(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 23 ? 'badge' : 'key';
	return label + result + c0893(result) + c0991(result);
}

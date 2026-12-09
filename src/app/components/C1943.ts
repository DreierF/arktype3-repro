import { c1802 } from './C1802.ts';

const LABELS = ['value', 'event empty', 'figure release method', 'model party total', 'tree reason', 'level total', 'area', 'author status', 'bundle'];

/** Column party description canvas line empty mode. */
export function c1943(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 40 ? 'field' : 'position';
	return label + result + c1802(label);
}

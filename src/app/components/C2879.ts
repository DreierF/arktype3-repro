import { c2715 } from './C2715.ts';
import { c2708 } from './C2708.ts';

const LABELS = ['document', 'compare score', 'location', 'duration', 'event note', 'property', 'error', 'index', 'flag child expand'];

/** Baseline step layout. */
export function c2879(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 13 ? 'active' : 'list';
	return label + result + c2715(input) + c2708(result);
}

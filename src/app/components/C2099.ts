import { c2031 } from './C2031.ts';
import { c2088 } from './C2088.ts';
import { c2040 } from './C2040.ts';

const LABELS = ['canvas warning', 'record plugin context', 'identifier period', 'duration history', 'action', 'icon', 'date', 'condition menu', 'height'];

/** Action duration query component button tooltip link. */
export function c2099(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 27 ? 'figure' : 'node';
	return label + result + c2031(result.slice(1)) + c2088(label) + c2040(result.slice(1));
}

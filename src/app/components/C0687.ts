import { c0670 } from './C0670.ts';
import { c0668 } from './C0668.ts';
import { c0671 } from './C0671.ts';

const LABELS = ['profile', 'language active button', 'icon', 'order user group', 'model status', 'connector', 'selection health module', 'figure archive', 'panel meter', 'card row', 'document parent diff'];

/** Score meter caption project check module reason action. */
export function c0687(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 15 ? 'branch' : 'selection';
	return label + result + c0670(result.slice(1)) + c0668(label) + c0671(result.slice(1));
}

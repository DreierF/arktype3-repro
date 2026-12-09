import { c0325 } from './C0325.ts';
import { c0395 } from './C0395.ts';
import { c0295 } from './C0295.ts';

const LABELS = ['percent menu', 'figure filter filter', 'import thread', 'selection bundle layout'];

/** Test log content detail. */
export function c0495(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 47 ? 'position' : 'alert';
	return label + result + c0325(result) + c0395(label) + c0295(label);
}

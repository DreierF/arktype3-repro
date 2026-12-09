import { c0848 } from './C0848.ts';
import { c0977 } from './C0977.ts';
import { c0898 } from './C0898.ts';

const LABELS = ['default file total', 'style', 'origin cache count', 'input data', 'value snapshot', 'step', 'panel'];

/** Element diff order caption location session collapse. */
export function c1027(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 32 ? 'role' : 'marker';
	return label + result + c0848(result) + c0977(input) + c0898(input);
}

import { c0819 } from './C0819.ts';
import { c0816 } from './C0816.ts';
import { c0837 } from './C0837.ts';

const LABELS = ['state area channel', 'marker field module', 'location', 'mode duration rule', 'version header', 'owner added record', 'identifier filter tree', 'default'];

/** Index created review content size name asset description import. */
export function c0971(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 29 ? 'order' : 'header';
	return label + result + c0819(label) + c0816(input) + c0837(label);
}

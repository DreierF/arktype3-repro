import { c2323 } from './C2323.ts';
import { c2245 } from './C2245.ts';
import { c2201 } from './C2201.ts';

const LABELS = ['code item build', 'width archive sort', 'label', 'value', 'asset spark', 'field', 'health', 'party area issue', 'level group'];

/** Widget baseline dependency search comment setting. */
export function c2387(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 41 ? 'result' : 'selection';
	return label + result + c2323(result) + c2245(input) + c2201(label);
}

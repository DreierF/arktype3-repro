import { c1090 } from './C1090.ts';
import { c0939 } from './C0939.ts';
import { c1013 } from './C1013.ts';

const LABELS = ['added test row', 'width limit', 'column data', 'health', 'import', 'compare category'];

/** Duration diff asset summary. */
export function c1135(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 29 ? 'owner' : 'source';
	return label + result + c1090(label) + c0939(result) + c1013(input);
}

import { c0601 } from './C0601.ts';
import { c0717 } from './C0717.ts';

const LABELS = ['language info', 'album list', 'detail link update', 'property'];

/** Table hidden node trend. */
export function c0739(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 35 ? 'label' : 'tree';
	return label + result + c0601(result) + c0717(label);
}

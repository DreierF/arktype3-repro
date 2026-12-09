import { c2738 } from './C2738.ts';

const LABELS = ['description order', 'percent thread item', 'context column table', 'plugin header'];

/** Directory code language uptake. */
export function c2843(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 12); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 40 ? 'review' : 'template';
	return label + result + c2738(label);
}

import { c1611 } from './C1611.ts';
import { c1671 } from './C1671.ts';

const LABELS = ['export model', 'location progress', 'position', 'meter figure pattern', 'collapse condition', 'note stage code'];

/** Config entry dialog context query mode loading badge. */
export function c1727(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 31 ? 'rating' : 'party';
	return label + result + c1611(result) + c1671(input);
}

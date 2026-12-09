import { c0467 } from './C0467.ts';

const LABELS = ['progress panel', 'condition', 'active pattern', 'code'];

/** Time template template summary page canvas card tooltip. */
export function c0603(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 39 ? 'pattern' : 'page';
	return label + result + c0467(label);
}

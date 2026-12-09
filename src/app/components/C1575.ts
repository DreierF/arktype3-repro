import { c1490 } from './C1490.ts';

const LABELS = ['depth list', 'description node range', 'text index', 'widget'];

/** Name annotation order flag expand issue language. */
export function c1575(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 33 ? 'connector' : 'party';
	return label + result + c1490(input);
}

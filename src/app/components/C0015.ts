import { c0000 } from './C0000.ts';

const LABELS = ['order profile', 'hidden canvas', 'release', 'error added', 'position', 'annotation', 'record check', 'count diff path', 'field party'];

/** Unit label canvas profile parent rule trend height folder. */
export function c0015(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 18 ? 'exterior' : 'template';
	return label + result + c0000(input);
}

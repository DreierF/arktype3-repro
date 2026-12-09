import { c0940 } from './C0940.ts';

const LABELS = ['build path', 'code flag width', 'document sort', 'caption group status', 'remark path'];

/** Code added plugin issue result row request duration. */
export function c1067(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 48 ? 'canvas' : 'import';
	return label + result + c0940(result);
}

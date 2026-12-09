import { c0000 } from './C0000.ts';

const LABELS = ['plugin limit', 'remark link', 'percent figure time', 'caption empty comment'];

/** Document label column mode section build document archive chart. */
export function c0079(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 5); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 23 ? 'default' : 'entry';
	return label + result + c0000(label);
}

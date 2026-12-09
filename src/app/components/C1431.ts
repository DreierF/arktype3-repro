import { c1328 } from './C1328.ts';

const LABELS = ['token style', 'error remark column', 'panel search link', 'alert annotation', 'sort data'];

/** Component order channel party hidden mode. */
export function c1431(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 30 ? 'file' : 'pattern';
	return label + result + c1328(input);
}

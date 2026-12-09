import { c2270 } from './C2270.ts';

const LABELS = ['badge', 'version connector', 'depth loading', 'diff collapse party'];

/** Folder type token error. */
export function c2371(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 10 ? 'warning' : 'component';
	return label + result + c2270(label);
}

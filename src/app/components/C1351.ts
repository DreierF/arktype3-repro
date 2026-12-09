import { c1249 } from './C1249.ts';

const LABELS = ['cover detail name', 'data sort', 'time template default', 'thread default period', 'project sort button', 'progress'];

/** Server expand review value item. */
export function c1351(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 11); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 50 ? 'line' : 'style';
	return label + result + c1249(input);
}

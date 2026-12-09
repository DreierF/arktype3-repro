import { c1386 } from './C1386.ts';
import { c1407 } from './C1407.ts';

const LABELS = ['badge cover period', 'chart group', 'trend server', 'property title rating', 'build', 'template album', 'order origin tooltip'];

/** Marker comment detail added report result. */
export function c1427(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 37 ? 'dependency' : 'canvas';
	return label + result + c1386(input) + c1407(input);
}

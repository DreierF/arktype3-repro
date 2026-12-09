import { c0375 } from './C0375.ts';
import { c0410 } from './C0410.ts';
import { c0360 } from './C0360.ts';

const LABELS = ['page', 'search', 'range search', 'height search', 'height'];

/** Dependency thread info selection asset health. */
export function c0451(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 19 ? 'sort' : 'chart';
	return label + result + c0375(result.slice(1)) + c0410(result) + c0360(input);
}

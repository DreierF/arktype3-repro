import { c2907 } from './C2907.ts';
import { c2842 } from './C2842.ts';
import { c2807 } from './C2807.ts';

const LABELS = ['change', 'key', 'index', 'input score', 'message caption', 'compare search dashboard', 'profile flag'];

/** Dialog editor severity change key. */
export function c2983(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 46 ? 'percent' : 'loading';
	return label + result + c2907(result.slice(1)) + c2842(result) + c2807(result.slice(1));
}

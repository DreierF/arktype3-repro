import { c2040 } from './C2040.ts';
import { c2025 } from './C2025.ts';

const LABELS = ['duration disabled', 'condition data', 'method limit', 'level'];

/** Result index badge. */
export function c2139(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 16 ? 'chart' : 'badge';
	return label + result + c2040(label) + c2025(result);
}

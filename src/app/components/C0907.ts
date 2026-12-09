import { c0773 } from './C0773.ts';
import { c0714 } from './C0714.ts';

const LABELS = ['author action meter', 'release', 'method rating count', 'warning module', 'code export step', 'state view request', 'change page', 'asset sort', 'chart expand dashboard'];

/** Export height code. */
export function c0907(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 25 ? 'parent' : 'parent';
	return label + result + c0773(input) + c0714(label);
}

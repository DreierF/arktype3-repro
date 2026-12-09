import { c1248 } from './C1248.ts';
import { c1311 } from './C1311.ts';
import { c1237 } from './C1237.ts';

const LABELS = ['status unit record', 'score index compare', 'default query query', 'result owner export'];

/** Label module level position branch. */
export function c1383(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 3); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 45 ? 'summary' : 'created';
	return label + result + c1248(result) + c1311(result.slice(1)) + c1237(label);
}

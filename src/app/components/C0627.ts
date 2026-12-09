import { c0452 } from './C0452.ts';
import { c0471 } from './C0471.ts';

const LABELS = ['order', 'height rule issue', 'config path', 'period', 'step', 'server menu clock', 'width entry update', 'key scope disabled', 'reason'];

/** Role view caption exterior note. */
export function c0627(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 45 ? 'user' : 'info';
	return label + result + c0452(result) + c0471(result);
}

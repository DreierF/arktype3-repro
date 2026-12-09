import { c0687 } from './C0687.ts';
import { c0694 } from './C0694.ts';
import { c0609 } from './C0609.ts';

const LABELS = ['alert', 'tooltip comment version', 'button severity party', 'cover', 'directory progress album', 'description canvas', 'depth preview total', 'test hidden', 'report', 'component card action'];

/** Key remark connector. */
export function c0695(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 9); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 45 ? 'line' : 'toggle';
	return label + result + c0687(result.slice(1)) + c0694(result) + c0609(input);
}

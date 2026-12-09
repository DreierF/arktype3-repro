import { c1752 } from './C1752.ts';
import { c1719 } from './C1719.ts';

const LABELS = ['row message', 'page width height', 'bundle format widget', 'reason list alert', 'result'];

/** Component search module exterior size. */
export function c1835(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 7); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 25 ? 'meter' : 'state';
	return label + result + c1752(label) + c1719(label);
}

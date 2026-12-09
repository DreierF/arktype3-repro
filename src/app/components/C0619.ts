import { c0561 } from './C0561.ts';

const LABELS = ['area created account', 'message unit range', 'account', 'card', 'value location', 'widget component'];

/** Method style percent. */
export function c0619(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 20 ? 'item' : 'column';
	return label + result + c0561(result);
}

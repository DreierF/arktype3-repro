import { c1577 } from './C1577.ts';
import { c1650 } from './C1650.ts';

const LABELS = ['trend bundle history', 'chart unit exterior', 'server property', 'section figure', 'account origin date', 'duration', 'option', 'baseline summary', 'error title', 'condition spark'];

/** Format search user value created. */
export function c1715(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 14 ? 'dashboard' : 'label';
	return label + result + c1577(result) + c1650(result);
}

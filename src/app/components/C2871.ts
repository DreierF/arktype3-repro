import { c2728 } from './C2728.ts';
import { c2773 } from './C2773.ts';
import { c2851 } from './C2851.ts';

const LABELS = ['branch info spark', 'rating info style', 'location user', 'state', 'format revision', 'mode layout loading', 'uptake server', 'input bundle', 'context filter', 'date page version', 'position'];

/** Range request import severity context build action component check. */
export function c2871(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 6); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 34 ? 'collapse' : 'widget';
	return label + result + c2728(input) + c2773(input) + c2851(result.slice(1));
}

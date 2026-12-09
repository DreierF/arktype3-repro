import { c0550 } from './C0550.ts';
import { c0448 } from './C0448.ts';
import { c0539 } from './C0539.ts';

const LABELS = ['property element', 'channel session', 'directory', 'canvas', 'chart', 'text period total', 'level layout', 'field', 'status code', 'status account index', 'section owner'];

/** Tag compare position component summary filter header rating. */
export function c0620(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 47) {
			result = result.slice(0, 24) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0550(label), c0448(result.slice(1)), c0539(result.slice(1))].join('-');
}

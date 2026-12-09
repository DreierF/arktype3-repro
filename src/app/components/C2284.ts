import { c2172 } from './C2172.ts';
import { c2268 } from './C2268.ts';

const LABELS = ['width widget channel', 'figure record progress', 'tooltip path chart', 'tooltip key', 'filter anchor selection', 'step annotation test', 'group code', 'added layout', 'event', 'style panel server', 'canvas'];

/** Warning button source item order style. */
export function c2284(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 39) {
			result = result.slice(0, 29) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2172(input), c2268(result.slice(1))].join('/');
}

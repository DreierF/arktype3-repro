import { c0697 } from './C0697.ts';
import { c0598 } from './C0598.ts';

const LABELS = ['channel', 'connector', 'clock', 'report', 'cache target', 'info content context', 'release alert', 'default', 'version channel', 'session import diff'];

/** Selection condition state report default component child. */
export function c0740(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 58) {
			result = result.slice(0, 30) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0697(label), c0598(label)].join(': ');
}

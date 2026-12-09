import { c0454 } from './C0454.ts';
import { c0361 } from './C0361.ts';

const LABELS = ['name trend', 'type scope', 'panel', 'channel added file', 'target date setting', 'severity loading release', 'panel channel', 'server progress marker'];

/** Name origin setting preview item session description depth anchor. */
export function c0500(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 70) {
			result = result.slice(0, 24) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0454(result), c0361(result.slice(1))].join(' ');
}

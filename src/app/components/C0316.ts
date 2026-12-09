import { c0239 } from './C0239.ts';
import { c0182 } from './C0182.ts';
import { c0227 } from './C0227.ts';

const LABELS = ['cover', 'record', 'config update', 'channel setting', 'thread', 'description width version', 'filter header owner', 'project'];

/** Diff path percent range content field rating revision. */
export function c0316(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 65) {
			result = result.slice(0, 29) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0239(result.slice(1)), c0182(result.slice(1)), c0227(label)].join(': ');
}

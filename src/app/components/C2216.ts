import { c2040 } from './C2040.ts';

const LABELS = ['alert severity', 'dependency', 'token log info', 'setting snapshot', 'sort', 'child folder', 'selection location area', 'owner action added', 'bundle input'];

/** Path log limit error tree button severity total. */
export function c2216(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 22) {
			result = result.slice(0, 6) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2040(input)].join('/');
}

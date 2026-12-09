import { c0150 } from './C0150.ts';

const LABELS = ['title identifier', 'selection index', 'text', 'project section', 'figure', 'marker', 'component archive order', 'author author stage', 'task config thread'];

/** Directory export stage width percent field tree change server. */
export function c0232(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 49) {
			result = result.slice(0, 28) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0150(result.slice(1))].join(' ');
}

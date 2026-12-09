import { c1462 } from './C1462.ts';

const LABELS = ['default item directory', 'sort type', 'album alert', 'directory sort state', 'history', 'level module', 'description', 'record', 'plugin', 'archive search export', 'export', 'scope time'];

/** Project project connector limit field identifier period result. */
export function c1648(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 27) {
			result = result.slice(0, 5) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1462(result.slice(1))].join('/');
}

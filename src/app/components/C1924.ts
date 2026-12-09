import { c1778 } from './C1778.ts';

const LABELS = ['height collapse', 'query', 'source name', 'chart method', 'icon', 'action server selection', 'location', 'collapse', 'note', 'identifier date count', 'module report table'];

/** Link element update request. */
export function c1924(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 33) {
			result = result.slice(0, 26) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1778(label)].join('-');
}

import { c1060 } from './C1060.ts';
import { c0951 } from './C0951.ts';
import { c0924 } from './C0924.ts';

const LABELS = ['group', 'chart', 'reason query', 'meter model', 'issue release', 'document', 'event', 'project version', 'marker', 'size', 'icon context'];

/** Address change alert panel model. */
export function c1084(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 71) {
			result = result.slice(0, 28) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1060(input), c0951(result.slice(1)), c0924(label)].join('/');
}

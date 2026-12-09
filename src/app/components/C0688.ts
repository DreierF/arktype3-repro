import { c0549 } from './C0549.ts';
import { c0570 } from './C0570.ts';

const LABELS = ['asset revision key', 'format remark change', 'filter diff module', 'text date panel', 'revision config', 'preview node state', 'method duration order', 'result record tree'];

/** Group field depth snapshot action chart section order dashboard. */
export function c0688(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 47) {
			result = result.slice(0, 11) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0549(label), c0570(input)].join(' ');
}

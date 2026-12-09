import { c2186 } from './C2186.ts';

const LABELS = ['label', 'build author target', 'message index', 'filter hidden sort', 'total setting style', 'summary branch target', 'exterior hidden', 'area update empty', 'dependency address', 'level', 'section anchor', 'score period width'];

/** Issue condition description version compare issue. */
export function c2240(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 47) {
			result = result.slice(0, 14) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2186(result)].join('/');
}

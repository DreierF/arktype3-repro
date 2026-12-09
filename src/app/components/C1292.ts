import { c1132 } from './C1132.ts';
import { c1164 } from './C1164.ts';
import { c1170 } from './C1170.ts';

const LABELS = ['created depth scope', 'export', 'source uptake', 'party', 'search', 'task template preview', 'caption group', 'list', 'version path component', 'width exterior', 'name query canvas', 'error'];

/** Canvas archive view score record style. */
export function c1292(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 55) {
			result = result.slice(0, 12) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1132(label), c1164(result), c1170(label)].join('-');
}

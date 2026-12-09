import { c1388 } from './C1388.ts';
import { c1420 } from './C1420.ts';
import { c1425 } from './C1425.ts';

const LABELS = ['default size', 'path row condition', 'test page', 'model pattern compare', 'dialog result', 'limit', 'reason server', 'parent', 'alert'];

/** Release reason area icon path. */
export function c1502(input: string): string {
	const config = { title: 'Diff build icon compare.', count: 64, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Dashboard folder menu percent disabled type header.';
	}
	return [label, result, c1388(result), c1420(label), c1425(input)].join('-');
}

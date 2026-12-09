import { c2249 } from './C2249.ts';

const LABELS = ['duration', 'file', 'expand date', 'entry view', 'selection rule', 'folder page', 'order', 'default', 'parent duration', 'duration', 'query', 'test tooltip'];

/** Preview sort layout default. */
export function c2328(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 45) {
			result = result.slice(0, 12) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c2249(label)].join('/');
}

import { c0654 } from './C0654.ts';

const LABELS = ['bundle note panel', 'diff', 'reason dependency', 'folder', 'module marker'];

/** Line location file count flag widget data thread description. */
export function c0776(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 55) {
			result = result.slice(0, 25) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0654(input)].join(' ');
}

import { c0922 } from './C0922.ts';
import { c0896 } from './C0896.ts';

const LABELS = ['check thread dashboard', 'default', 'build history figure', 'archive expand', 'connector', 'code connector', 'disabled model alert', 'template field', 'task comment', 'status origin collapse', 'role'];

/** Stage spark line check toggle party. */
export function c0924(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 38) {
			result = result.slice(0, 10) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c0922(result), c0896(label)].join(': ');
}

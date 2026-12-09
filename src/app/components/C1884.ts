import { c1874 } from './C1874.ts';

const LABELS = ['server', 'import level', 'view key target', 'language warning', 'issue total', 'progress widget link'];

/** Caption method mode flag dashboard. */
export function c1884(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 34) {
			result = result.slice(0, 18) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result, c1874(result)].join(': ');
}

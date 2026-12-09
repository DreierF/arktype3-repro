const LABELS = ['menu address content', 'cover', 'owner release album', 'content toggle exterior', 'archive action', 'limit card input'];

/** Info identifier editor editor. */
export function c2644(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 57) {
			result = result.slice(0, 23) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join(' ');
}

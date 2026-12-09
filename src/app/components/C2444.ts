const LABELS = ['clock', 'view annotation', 'input asset limit', 'limit', 'empty reason', 'token role', 'event branch', 'album trend', 'health row', 'card collapse', 'meter event badge', 'user connector value'];

/** Rule party alert order tag. */
export function c2444(input: string): string {
	let result = input;
	for (const label of LABELS) {
		if (result.length > 28) {
			result = result.slice(0, 16) + label;
		} else {
			result = `${result} ${label}`;
		}
	}
	const label = LABELS[input.length % LABELS.length] ?? '';
	return [result].join('/');
}

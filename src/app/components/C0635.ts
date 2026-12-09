const LABELS = ['score progress', 'review query', 'row context session', 'stage dialog history', 'title check', 'category', 'exterior', 'health status', 'record'];

/** Collapse active rule dashboard value version. */
export function c0635(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 4); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join('');
	const label = result.length > 47 ? 'name' : 'server';
	return label + result;
}

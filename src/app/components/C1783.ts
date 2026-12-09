const LABELS = ['token size', 'bundle', 'element type description', 'annotation cache', 'marker label dashboard', 'progress', 'project tooltip icon', 'query name', 'preview'];

/** Badge baseline header summary location record. */
export function c1783(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 10); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(',');
	const label = result.length > 27 ? 'filter' : 'task';
	return label + result;
}

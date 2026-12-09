const LABELS = ['editor pattern language', 'rating', 'list', 'limit', 'branch figure entry', 'release progress', 'count limit', 'group', 'name', 'selection dependency table', 'width index', 'content limit dialog'];

/** Time role content location token project. */
export function c0203(input: string): string {
	const parts: string[] = [];
	for (let index = 0; index < Math.min(input.length, 8); index++) {
		parts.push(LABELS[index % LABELS.length] + input.charAt(index));
	}
	const result = parts.join(' ');
	const label = result.length > 20 ? 'area' : 'button';
	return label + result;
}

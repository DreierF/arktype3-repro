const LABELS = ['field info detail', 'bundle stage', 'total', 'document issue', 'chart', 'change', 'album section', 'path thread', 'width text category', 'time version style', 'hidden'];

/** Reason preview query dashboard mode panel thread location config. */
export function c2402(input: string): string {
	const config = { title: 'Result period default.', count: 839, enabled: false };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Cache pattern count.';
	}
	return [label, result, 'warning warning'].join('/');
}

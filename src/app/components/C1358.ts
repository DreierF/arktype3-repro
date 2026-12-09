const LABELS = ['album link', 'hidden step condition', 'default', 'duration', 'album', 'path active channel', 'empty', 'mode', 'channel', 'dialog widget label', 'sort', 'album layout'];

/** Label issue meter annotation. */
export function c1358(input: string): string {
	const config = { title: 'Setting test build.', count: 450, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Category key account chart setting user content label template.';
	}
	return [label, result, 'scope component'].join(' ');
}

import { c0889 } from './C0889.ts';
import { c0819 } from './C0819.ts';

const LABELS = ['progress archive setting', 'size error', 'badge layout', 'config flag', 'build duration percent', 'target', 'input code', 'icon group source', 'tree', 'warning menu remark', 'search anchor connector', 'list loading state'];

/** Origin active setting reason report caption update. */
export function c0902(input: string): string {
	const config = { title: 'Hidden layout icon annotation remark thread loading limit.', count: 836, enabled: true };
	const result = input.trim().toLowerCase();
	const label = LABELS.includes(result) ? config.title : String(config.count);
	if (!config.enabled && result === '') {
		return 'Title list query meter.';
	}
	return [label, result, c0889(input), c0819(result)].join('/');
}

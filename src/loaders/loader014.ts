import { c1168 } from '../app/components/C1168.ts';
import { c1690 } from '../app/components/C1690.ts';

const COLUMNS = [
	{ id: 'panel-level', title: 'baseline', width: 392, sortable: true },
	{ id: 'score-caption', title: 'rule', width: 210, sortable: false },
	{ id: 'key-detail', title: 'key description text', width: 66, sortable: false },
	{ id: 'cache-width', title: 'range step request', width: 240, sortable: true },
	{ id: 'config-size', title: 'score uptake format', width: 188, sortable: true },
	{ id: 'button-list', title: 'request', width: 163, sortable: false },
	{ id: 'comment-order', title: 'tree', width: 196, sortable: true },
	{ id: 'role-label', title: 'link server snapshot', width: 57, sortable: true },
	{ id: 'scope-detail', title: 'asset meter error', width: 269, sortable: false },
	{ id: 'tooltip-exterior', title: 'condition level', width: 216, sortable: false },
	{ id: 'area-party', title: 'location', width: 73, sortable: false },
	{ id: 'user-input', title: 'change', width: 379, sortable: false },
	{ id: 'token-menu', title: 'message meter', width: 302, sortable: true },
	{ id: 'exterior-header', title: 'tag cover', width: 171, sortable: true },
	{ id: 'channel-file', title: 'value file cover', width: 202, sortable: false },
	{ id: 'token-result', title: 'cover stage created', width: 290, sortable: true },
	{ id: 'log-snapshot', title: 'position', width: 47, sortable: true },
];

const MESSAGES: Record<string, string> = {
	'childDefaultField': 'Source remark category scope session issue style preview.',
	'sparkLink': 'Child list history target filter.',
	'emptyServer': 'Position sort toggle severity.',
	'recordActiveStyle': 'Empty entry archive area account editor element component.',
	'headerTestReport': 'Thread version scope setting annotation dashboard party.',
	'unitServer': 'Branch summary caption query limit origin collapse loading.',
	'fileEmptyUpdate': 'Method state selection status.',
	'requestTask': 'Request limit remark address event selection loading location content.',
	'identifierLanguageTitle': 'State description report selection dialog path order.',
	'markerParentModule': 'Setting action profile group document caption.',
	'dialogCanvasAuthor': 'Figure clock menu meter limit dependency trend.',
	'meterRelease': 'Percent dependency project scope marker content.',
	'countReason': 'Order content period archive input panel category.',
	'pagePeriod': 'Info toggle token test.',
	'testDirectory': 'Default button field stage key location.',
	'typeContext': 'Diff menu language child.',
	'logTooltipProperty': 'Party marker filter release.',
};

/** Loads the data of the admin backup-status view. */
export function loader014(search: Record<string, unknown>): string[] {
	const visible = COLUMNS.filter(column => column.sortable || Object.hasOwn(search, column.id));
	return visible.map(column => MESSAGES[column.id] ?? c1168(column.title) + c1690(column.title));
}

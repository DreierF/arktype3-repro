import { c0777 } from '../app/components/C0777.ts';
import { c1707 } from '../app/components/C1707.ts';

const COLUMNS = [
	{ id: 'asset-key', title: 'config expand spark', width: 129, sortable: true },
	{ id: 'description-request', title: 'component', width: 264, sortable: false },
	{ id: 'remark-tooltip', title: 'party canvas entry', width: 48, sortable: false },
	{ id: 'origin-row', title: 'range test', width: 376, sortable: true },
	{ id: 'cache-preview', title: 'value mode', width: 101, sortable: true },
	{ id: 'detail-expand', title: 'code loading', width: 43, sortable: false },
	{ id: 'log-cover', title: 'setting history owner', width: 262, sortable: false },
	{ id: 'report-data', title: 'check', width: 47, sortable: true },
	{ id: 'page-panel', title: 'preview', width: 289, sortable: true },
	{ id: 'loading-line', title: 'report', width: 80, sortable: true },
	{ id: 'node-directory', title: 'report created party', width: 215, sortable: false },
	{ id: 'file-panel', title: 'badge directory history', width: 319, sortable: false },
	{ id: 'note-default', title: 'key text request', width: 383, sortable: true },
	{ id: 'issue-meter', title: 'date', width: 205, sortable: true },
	{ id: 'tooltip-update', title: 'data', width: 126, sortable: false },
	{ id: 'summary-button', title: 'project location error', width: 355, sortable: false },
	{ id: 'action-origin', title: 'history', width: 353, sortable: true },
	{ id: 'exterior-active', title: 'style event health', width: 133, sortable: false },
];

const MESSAGES: Record<string, string> = {
	'reviewDetailAction': 'Author position key snapshot.',
	'errorUptake': 'Reason node icon.',
	'directoryEntryCount': 'Compare style scope table meter.',
	'formatDataFilter': 'Card preview sort description rule location row owner error.',
	'stepPatternMessage': 'Request list title area level.',
	'markerAnchorContext': 'Limit date entry.',
	'logChildProject': 'Condition config event.',
	'badgeFolder': 'Module remark format type result.',
	'activeLocationUpdate': 'Log method status.',
	'chartCard': 'Album marker option comment.',
	'positionProject': 'Report child field revision target.',
	'statusScopePosition': 'Health unit method period loading rating config.',
	'searchOrder': 'Loading build status asset branch module.',
	'locationView': 'Build source scope total result style code content.',
	'entryIdentifierAnchor': 'Tooltip severity toggle button created column revision author menu.',
	'actionRangeStep': 'Title badge account canvas status.',
	'groupFilePreview': 'Owner content cover code figure column.',
	'compareListTemplate': 'Report rule preview compare detail code element.',
};

/** Loads the data of the measures runs view. */
export function loader060(search: Record<string, unknown>): string[] {
	const visible = COLUMNS.filter(column => column.sortable || Object.hasOwn(search, column.id));
	return visible.map(column => MESSAGES[column.id] ?? c0777(column.title) + c1707(column.title));
}

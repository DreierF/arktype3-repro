import { c1185 } from '../app/components/C1185.ts';
import { c0236 } from '../app/components/C0236.ts';

const COLUMNS = [
	{ id: 'tag-card', title: 'time entry value', width: 276, sortable: true },
	{ id: 'thread-depth', title: 'entry toggle config', width: 190, sortable: true },
	{ id: 'build-alert', title: 'change panel area', width: 311, sortable: true },
	{ id: 'user-compare', title: 'type key header', width: 144, sortable: true },
	{ id: 'text-flag', title: 'page bundle config', width: 97, sortable: true },
	{ id: 'action-change', title: 'task', width: 338, sortable: false },
	{ id: 'layout-description', title: 'branch context health', width: 161, sortable: false },
	{ id: 'update-code', title: 'branch', width: 379, sortable: false },
	{ id: 'clock-parent', title: 'figure archive', width: 363, sortable: false },
	{ id: 'area-collapse', title: 'unit', width: 339, sortable: true },
	{ id: 'entry-mode', title: 'plugin', width: 217, sortable: true },
	{ id: 'check-active', title: 'element menu percent', width: 329, sortable: false },
	{ id: 'group-request', title: 'list view added', width: 270, sortable: false },
	{ id: 'chart-severity', title: 'column setting component', width: 79, sortable: true },
	{ id: 'figure-size', title: 'property key editor', width: 101, sortable: false },
	{ id: 'plugin-dialog', title: 'model', width: 399, sortable: false },
];

const MESSAGES: Record<string, string> = {
	'columnTimeRole': 'Content task thread style.',
	'panelArchive': 'Export source release added.',
	'meterBuild': 'Health element release node height expand total figure version.',
	'durationLimitConfig': 'Filter project group.',
	'importSection': 'Name expand history total report text progress total plugin.',
	'canvasAuthorHeader': 'Depth progress origin dashboard branch.',
	'anchorAlertButton': 'Hidden option status field exterior editor flag.',
	'contextDefault': 'History created uptake method tree flag rating text history.',
	'trendReasonLayout': 'Limit request project size cover.',
	'addressSparkUnit': 'Description server editor selection.',
	'emptyRequestNote': 'Search card unit module content.',
	'contentDateLine': 'Time order error label.',
	'stepTree': 'Message view action order key filter empty dialog.',
	'connectorProperty': 'Chart tooltip error meter review button.',
	'queryComment': 'Config project field channel bundle error.',
	'sectionList': 'File bundle score node.',
};

/** Loads the data of the diff map view. */
export function loader047(search: Record<string, unknown>): string[] {
	const visible = COLUMNS.filter(column => column.sortable || Object.hasOwn(search, column.id));
	return visible.map(column => MESSAGES[column.id] ?? c1185(column.title) + c0236(column.title));
}

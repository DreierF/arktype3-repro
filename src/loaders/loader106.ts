import { c1283 } from '../app/components/C1283.ts';
import { c0053 } from '../app/components/C0053.ts';

const COLUMNS = [
	{ id: 'health-record', title: 'component', width: 49, sortable: true },
	{ id: 'cover-item', title: 'key release', width: 95, sortable: false },
	{ id: 'toggle-target', title: 'pattern', width: 135, sortable: false },
	{ id: 'spark-date', title: 'file anchor area', width: 136, sortable: true },
	{ id: 'update-report', title: 'filter reason unit', width: 56, sortable: false },
	{ id: 'report-row', title: 'section', width: 160, sortable: true },
	{ id: 'view-field', title: 'session', width: 347, sortable: true },
	{ id: 'summary-version', title: 'step editor issue', width: 312, sortable: false },
	{ id: 'anchor-area', title: 'baseline', width: 280, sortable: true },
	{ id: 'button-reason', title: 'request review', width: 289, sortable: false },
	{ id: 'disabled-code', title: 'card detail', width: 210, sortable: true },
	{ id: 'entry-unit', title: 'entry', width: 351, sortable: false },
	{ id: 'clock-duration', title: 'title field issue', width: 214, sortable: false },
	{ id: 'button-caption', title: 'link preview snapshot', width: 311, sortable: false },
	{ id: 'toggle-list', title: 'query import', width: 328, sortable: true },
	{ id: 'log-list', title: 'empty session', width: 142, sortable: false },
	{ id: 'data-source', title: 'asset', width: 51, sortable: false },
	{ id: 'album-anchor', title: 'range index', width: 306, sortable: false },
	{ id: 'snapshot-check', title: 'section template', width: 379, sortable: false },
	{ id: 'check-diff', title: 'exterior message', width: 297, sortable: false },
];

const MESSAGES: Record<string, string> = {
	'typeUptakeCover': 'Count list name.',
	'scopeAccountIcon': 'Request column description address.',
	'rowUnitLabel': 'Input empty identifier disabled location.',
	'healthRequestMethod': 'Snapshot default health severity task bundle.',
	'versionComponent': 'Change asset size item release depth exterior user size.',
	'textAlertPosition': 'Spark connector created tree list sort.',
	'documentPeriodWidget': 'Session thread index menu.',
	'panelLogActive': 'Diff warning level unit remark child condition remark.',
	'branchError': 'Count info origin role range parent dashboard condition element.',
	'stateAnnotation': 'Directory author summary node exterior context figure added filter.',
	'captionCountReport': 'Issue order session error annotation asset record.',
	'issueFile': 'Anchor setting log test period score address child active.',
	'totalSourceBranch': 'Location note action user branch party editor height value.',
	'durationSearch': 'Field source name input date change loading error time.',
	'searchProperty': 'Issue collapse baseline section status search.',
	'annotationItemParty': 'Severity disabled width widget marker content link.',
	'dashboardKeyUnit': 'Link owner child party progress progress issue table field.',
	'panelPercentUpdate': 'Revision card archive level diff archive format thread label.',
	'addedRecord': 'Detail severity group token canvas.',
	'modeIdentifier': 'Connector source issue version filter button annotation header.',
};

/** Loads the data of the planning goals view. */
export function loader106(search: Record<string, unknown>): string[] {
	const visible = COLUMNS.filter(column => column.sortable || Object.hasOwn(search, column.id));
	return visible.map(column => MESSAGES[column.id] ?? c1283(column.title) + c0053(column.title));
}

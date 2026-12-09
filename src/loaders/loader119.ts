import { c0271 } from '../app/components/C0271.ts';
import { c1939 } from '../app/components/C1939.ts';

const COLUMNS = [
	{ id: 'active-session', title: 'scope remark table', width: 336, sortable: true },
	{ id: 'time-active', title: 'line', width: 107, sortable: true },
	{ id: 'field-mode', title: 'asset change icon', width: 377, sortable: false },
	{ id: 'dashboard-count', title: 'path icon detail', width: 76, sortable: true },
	{ id: 'canvas-project', title: 'bundle', width: 372, sortable: true },
	{ id: 'page-cover', title: 'entry child chart', width: 333, sortable: true },
	{ id: 'document-note', title: 'default language title', width: 241, sortable: false },
	{ id: 'node-note', title: 'label compare file', width: 122, sortable: true },
	{ id: 'log-child', title: 'total icon list', width: 138, sortable: true },
	{ id: 'check-dependency', title: 'note', width: 286, sortable: false },
	{ id: 'unit-score', title: 'snapshot project', width: 46, sortable: true },
	{ id: 'clock-period', title: 'server', width: 179, sortable: false },
	{ id: 'table-label', title: 'disabled field module', width: 310, sortable: false },
	{ id: 'pattern-percent', title: 'info report description', width: 66, sortable: true },
	{ id: 'anchor-selection', title: 'alert method', width: 304, sortable: false },
	{ id: 'compare-author', title: 'owner component panel', width: 172, sortable: false },
	{ id: 'plugin-setting', title: 'owner', width: 349, sortable: true },
	{ id: 'button-file', title: 'component condition', width: 165, sortable: true },
	{ id: 'context-code', title: 'range', width: 383, sortable: false },
];

const MESSAGES: Record<string, string> = {
	'badgeTarget': 'Pattern total data anchor search.',
	'groupThread': 'Location check context address period child icon detail.',
	'positionCard': 'Diff reason menu content channel tree.',
	'logCheckArchive': 'Added template snapshot severity.',
	'resultTokenStyle': 'Limit text alert width.',
	'logList': 'Content dialog source event.',
	'tooltipLabel': 'Info parent method editor compare.',
	'identifierTablePreview': 'Link context index update bundle level model.',
	'contextCommentOrder': 'Page reason step default active.',
	'releaseFileDocument': 'Line layout link column marker.',
	'serverUpdate': 'Layout header view asset line.',
	'expandDiff': 'Icon report note title area target party.',
	'limitDepthDisabled': 'Filter compare table baseline account.',
	'fieldActiveRevision': 'Origin branch code marker position active.',
	'periodReleaseFolder': 'List progress panel report.',
	'tagBranchAlbum': 'Name group row directory severity component description.',
	'captionNoteMenu': 'Parent added component record action total style.',
	'conditionDisabledCompare': 'Diff token version pattern anchor text alert state.',
	'durationRuleSnapshot': 'Note channel menu width.',
};

/** Loads the data of the heatmap changed view. */
export function loader119(search: Record<string, unknown>): string[] {
	const visible = COLUMNS.filter(column => column.sortable || Object.hasOwn(search, column.id));
	return visible.map(column => MESSAGES[column.id] ?? c0271(column.title) + c1939(column.title));
}

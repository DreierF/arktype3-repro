import { c1997 } from '../app/components/C1997.ts';
import { c0821 } from '../app/components/C0821.ts';

const COLUMNS = [
	{ id: 'action-severity', title: 'path created', width: 242, sortable: true },
	{ id: 'description-entry', title: 'info baseline', width: 82, sortable: false },
	{ id: 'node-child', title: 'dependency plugin state', width: 63, sortable: false },
	{ id: 'account-origin', title: 'card canvas', width: 348, sortable: false },
	{ id: 'menu-score', title: 'module', width: 314, sortable: false },
	{ id: 'warning-created', title: 'tooltip', width: 95, sortable: true },
	{ id: 'change-property', title: 'cover', width: 249, sortable: false },
	{ id: 'build-duration', title: 'check limit', width: 219, sortable: false },
	{ id: 'scope-language', title: 'revision size album', width: 87, sortable: true },
	{ id: 'section-height', title: 'cover entry format', width: 221, sortable: false },
	{ id: 'token-toggle', title: 'limit', width: 232, sortable: true },
	{ id: 'uptake-plugin', title: 'position anchor', width: 54, sortable: false },
	{ id: 'review-issue', title: 'marker', width: 380, sortable: true },
	{ id: 'baseline-value', title: 'version import', width: 90, sortable: true },
	{ id: 'anchor-setting', title: 'step', width: 250, sortable: true },
	{ id: 'score-tree', title: 'health log', width: 102, sortable: false },
	{ id: 'role-style', title: 'description role', width: 297, sortable: false },
];

const MESSAGES: Record<string, string> = {
	'rangeScope': 'Author sort user view.',
	'compareTableOwner': 'Filter icon context.',
	'authorTimeBundle': 'Role view thread file party.',
	'changeBuild': 'Summary request session time index.',
	'defaultHistoryLayout': 'Total plugin module address item search spark.',
	'menuScoreDepth': 'Language unit message dashboard profile mode.',
	'commentIconSelection': 'Path cover change.',
	'documentWarning': 'Disabled index health event.',
	'remarkTargetCount': 'Editor annotation result.',
	'reviewUpdateServer': 'Rating marker source.',
	'messageFile': 'Caption method active.',
	'pluginAnchorReason': 'View source status level.',
	'tagFolder': 'Time field canvas directory.',
	'issueCheck': 'Disabled clock revision server date category.',
	'disabledTable': 'Connector export active test issue key.',
	'chartColumn': 'Row export message detail target score title data disabled.',
	'itemDisabled': 'Added setting bundle line profile source anchor.',
};

/** Loads the data of the events review view. */
export function loader005(search: Record<string, unknown>): string[] {
	const visible = COLUMNS.filter(column => column.sortable || Object.hasOwn(search, column.id));
	return visible.map(column => MESSAGES[column.id] ?? c1997(column.title) + c0821(column.title));
}

import { c1106 } from '../app/components/C1106.ts';
import { c1264 } from '../app/components/C1264.ts';

const COLUMNS = [
	{ id: 'key-added', title: 'meter', width: 277, sortable: true },
	{ id: 'trend-duration', title: 'tag', width: 340, sortable: true },
	{ id: 'revision-score', title: 'option style header', width: 112, sortable: false },
	{ id: 'group-tooltip', title: 'field model', width: 365, sortable: true },
	{ id: 'event-channel', title: 'message document warning', width: 43, sortable: false },
	{ id: 'date-health', title: 'panel', width: 258, sortable: false },
	{ id: 'token-info', title: 'import type', width: 363, sortable: true },
	{ id: 'album-page', title: 'history type', width: 126, sortable: true },
	{ id: 'party-active', title: 'import step', width: 261, sortable: true },
	{ id: 'score-label', title: 'result', width: 251, sortable: true },
	{ id: 'condition-page', title: 'state default history', width: 298, sortable: true },
	{ id: 'severity-channel', title: 'asset size', width: 283, sortable: true },
	{ id: 'card-model', title: 'channel snapshot', width: 356, sortable: false },
	{ id: 'mode-header', title: 'log record address', width: 335, sortable: true },
	{ id: 'canvas-origin', title: 'type rating snapshot', width: 259, sortable: true },
];

const MESSAGES: Record<string, string> = {
	'unitTooltip': 'State result album.',
	'areaKeyQuery': 'Exterior pattern compare time table profile summary cache.',
	'warningTooltipExport': 'Asset property build health width query import anchor tree.',
	'historyTargetAdded': 'Severity owner component asset test caption warning.',
	'flagScoreChannel': 'Version link address hidden method type tree height progress.',
	'folderToken': 'Alert tag preview party cover dialog connector.',
	'archiveHeight': 'Empty widget location event.',
	'scopeStatus': 'Range method cover exterior type line.',
	'checkRemarkList': 'Source selection target tooltip component parent log date.',
	'documentData': 'Column unit total caption.',
	'tableCompare': 'Change list parent session cover.',
	'trendReleaseNote': 'Area change comment import state note.',
	'buildUserMeter': 'Level link node owner.',
	'albumThreadName': 'Condition tooltip remark remark format.',
	'archiveConnectorPeriod': 'Badge revision hidden component.',
};

/** Loads the data of the planning review-edit view. */
export function loader100(search: Record<string, unknown>): string[] {
	const visible = COLUMNS.filter(column => column.sortable || Object.hasOwn(search, column.id));
	return visible.map(column => MESSAGES[column.id] ?? c1106(column.title) + c1264(column.title));
}

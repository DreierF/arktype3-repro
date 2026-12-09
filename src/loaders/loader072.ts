import { c0286 } from '../app/components/C0286.ts';
import { c1105 } from '../app/components/C1105.ts';

const COLUMNS = [
	{ id: 'filter-plugin', title: 'result', width: 153, sortable: true },
	{ id: 'report-key', title: 'channel profile', width: 269, sortable: true },
	{ id: 'task-panel', title: 'session widget', width: 157, sortable: false },
	{ id: 'column-index', title: 'dependency spark', width: 122, sortable: false },
	{ id: 'text-badge', title: 'canvas property', width: 321, sortable: true },
	{ id: 'field-owner', title: 'party button parent', width: 165, sortable: false },
	{ id: 'baseline-progress', title: 'score', width: 345, sortable: true },
	{ id: 'rule-label', title: 'event default', width: 374, sortable: false },
	{ id: 'format-tag', title: 'import profile token', width: 146, sortable: true },
	{ id: 'mode-table', title: 'spark result', width: 269, sortable: false },
	{ id: 'query-origin', title: 'identifier search', width: 158, sortable: false },
	{ id: 'value-export', title: 'row layout', width: 72, sortable: false },
	{ id: 'module-entry', title: 'progress condition', width: 351, sortable: false },
	{ id: 'method-scope', title: 'panel', width: 60, sortable: true },
	{ id: 'meter-check', title: 'percent dialog', width: 209, sortable: true },
];

const MESSAGES: Record<string, string> = {
	'menuViewSection': 'Layout path reason setting range area branch user component.',
	'widgetRatingAuthor': 'Marker uptake button sort.',
	'menuBranch': 'Line badge target key identifier node.',
	'releaseWidth': 'Error element token baseline.',
	'depthConnector': 'Pattern unit marker link view key update.',
	'severityReportCover': 'Section card album depth diff button meter.',
	'dependencyStageSearch': 'Language export profile build message.',
	'issueSort': 'Chart health link diff count.',
	'stateButtonType': 'Depth limit severity.',
	'searchChannel': 'Cache limit index rating total summary preview.',
	'groupItemRole': 'Config address time item version selection request.',
	'limitConditionRevision': 'Time range anchor.',
	'conditionRule': 'Search owner format height period check connector reason test.',
	'issueAssetLayout': 'Type change search.',
	'contextCategory': 'Count caption model active method owner profile bundle table.',
};

/** Loads the data of the workspace imports view. */
export function loader072(search: Record<string, unknown>): string[] {
	const visible = COLUMNS.filter(column => column.sortable || Object.hasOwn(search, column.id));
	return visible.map(column => MESSAGES[column.id] ?? c0286(column.title) + c1105(column.title));
}

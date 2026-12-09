import { c1039 } from '../app/components/C1039.ts';
import { c2945 } from '../app/components/C2945.ts';

const COLUMNS = [
	{ id: 'limit-table', title: 'action time', width: 334, sortable: false },
	{ id: 'level-button', title: 'mode template', width: 108, sortable: true },
	{ id: 'limit-compare', title: 'language', width: 236, sortable: false },
	{ id: 'progress-component', title: 'layout', width: 375, sortable: false },
	{ id: 'tree-child', title: 'canvas', width: 287, sortable: true },
	{ id: 'item-parent', title: 'origin dashboard', width: 128, sortable: true },
	{ id: 'state-unit', title: 'report', width: 60, sortable: true },
	{ id: 'rating-account', title: 'parent', width: 272, sortable: true },
	{ id: 'input-report', title: 'model', width: 391, sortable: false },
	{ id: 'option-server', title: 'range plugin', width: 97, sortable: false },
	{ id: 'chart-branch', title: 'module', width: 83, sortable: false },
	{ id: 'link-uptake', title: 'uptake', width: 341, sortable: true },
	{ id: 'badge-report', title: 'entry condition node', width: 272, sortable: false },
	{ id: 'icon-date', title: 'loading filter', width: 198, sortable: true },
	{ id: 'model-sort', title: 'value', width: 69, sortable: false },
	{ id: 'element-annotation', title: 'export mode item', width: 40, sortable: true },
	{ id: 'uptake-build', title: 'pattern path change', width: 359, sortable: true },
	{ id: 'header-version', title: 'test column clock', width: 99, sortable: true },
	{ id: 'spark-name', title: 'target', width: 123, sortable: false },
	{ id: 'change-panel', title: 'compare', width: 84, sortable: false },
	{ id: 'event-cover', title: 'sort icon', width: 294, sortable: false },
	{ id: 'chart-diff', title: 'disabled line review', width: 248, sortable: true },
	{ id: 'import-snapshot', title: 'order origin', width: 54, sortable: true },
	{ id: 'page-cover', title: 'category', width: 301, sortable: false },
	{ id: 'layout-release', title: 'version', width: 110, sortable: false },
];

const MESSAGES: Record<string, string> = {
	'categoryTypeReport': 'Added stage clock description rule field entry.',
	'messageSparkTask': 'Key origin link loading.',
	'diffPlugin': 'Format bundle profile request caption issue review.',
	'documentIconCategory': 'Config time export panel target warning.',
	'userExteriorHeader': 'Review figure value date.',
	'messageLabelHeight': 'Detail target position data module severity reason version file.',
	'textTemplate': 'List token document.',
	'healthDocumentOption': 'Added update toggle icon.',
	'menuReport': 'Expand log date parent document.',
	'pathPageThread': 'Issue target pattern info row option.',
	'keyLineStage': 'Added step dependency total.',
	'tagProfile': 'Config module level alert unit review.',
	'pluginImportBadge': 'Added action profile.',
	'textMethodIcon': 'Import disabled value.',
	'sparkTagMode': 'Location spark button sort error parent list record.',
	'previewChildDashboard': 'Area sort anchor folder branch code.',
	'trendArchivePosition': 'Area depth search snapshot layout origin.',
	'buildQueryHistory': 'Total compare folder.',
	'profileExterior': 'Context loading info flag dialog sort progress.',
	'queryIssueTitle': 'Size row compare.',
	'entryAnchorFlag': 'Meter item mode server page caption expand.',
	'buildGroupTime': 'Level location duration.',
	'connectorEntryUptake': 'Document header toggle group.',
	'treeTarget': 'History canvas session.',
	'linePlugin': 'Layout state config report.',
};

/** Loads the data of the admin role-edit view. */
export function loader012(search: Record<string, unknown>): string[] {
	const visible = COLUMNS.filter(column => column.sortable || Object.hasOwn(search, column.id));
	return visible.map(column => MESSAGES[column.id] ?? c1039(column.title) + c2945(column.title));
}

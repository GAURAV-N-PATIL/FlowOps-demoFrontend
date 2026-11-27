import { activeWorkflows, recommendations } from '../data/panels';
import { workflowNodes } from '../data/workflows';
import type { SearchResult } from '../types/demo';
import type { Approval } from '../types/panels';
import { formatCount } from './format';

const includesQuery = (value: string, query: string) => value.toLowerCase().includes(query);

/** Searches the deterministic local sample data. Results point at dashboard sections. */
export function searchDemoData(query: string, approvals: readonly Approval[]): SearchResult[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return [];

  const results: SearchResult[] = [];

  for (const node of workflowNodes) {
    if (includesQuery(`${node.title} ${node.detail} ${node.description}`, needle)) {
      results.push({
        id: `workflow-${node.id}`,
        kind: 'Workflow step',
        title: node.title,
        meta: `${formatCount(node.count)} · ${node.detail}`,
        targetId: 'workflow-map-title',
        nodeId: node.id,
      });
    }
  }

  for (const approval of approvals) {
    if (includesQuery(`${approval.request} ${approval.department} ${approval.owner} ${approval.risk}`, needle)) {
      results.push({
        id: `approval-${approval.id}`,
        kind: 'Approval',
        title: approval.request,
        meta: `${approval.department} · ${approval.owner} · ${approval.state}`,
        targetId: 'panel-approvals',
      });
    }
  }

  for (const item of recommendations) {
    if (includesQuery(`${item.text} ${item.detail} ${item.severity}`, needle)) {
      results.push({
        id: `recommendation-${item.id}`,
        kind: 'Recommendation',
        title: item.text,
        meta: `${item.severity} severity`,
        targetId: 'panel-recs',
      });
    }
  }

  for (const workflow of activeWorkflows) {
    if (includesQuery(`${workflow.name} ${workflow.detail} ${workflow.status}`, needle)) {
      results.push({
        id: `active-${workflow.id}`,
        kind: 'Active workflow',
        title: workflow.name,
        meta: `${workflow.status} · ${workflow.progress}% complete`,
        targetId: 'panel-active',
      });
    }
  }

  return results.slice(0, 10);
}

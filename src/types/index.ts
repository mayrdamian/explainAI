export type Severity = 'info' | 'warning' | 'critical'
export type StatusLevel = 'ok' | 'info' | 'warning' | 'critical'
export type ComplianceSeverity = 'pass' | 'warning' | 'violation'

export interface TimelineEvent {
  id: string
  timestamp: string
  timestampMs: number
  title: string
  subtitle: string
  category: 'perception' | 'planning' | 'control' | 'abort'
  severity: Severity
  hasDetail: boolean
}

export interface VariableGroup {
  eventId: string
  sections: VariableSection[]
}

export interface VariableSection {
  id: string
  label: string
  icon: string
  variables: Variable[]
}

export interface Variable {
  id: string
  key: string
  value: string
  unit?: string
  status: StatusLevel
  hasNarrative: boolean
  narrativeId: string
}

export interface NarrativeRecord {
  id: string
  title: string
  causalNarrative: string
  engineerNote?: AuditNote
  complianceFlag?: ComplianceFlag
  counterfactual?: Counterfactual
}

export interface AuditNote {
  severity: Severity
  author: string
  timestamp: string
  body: string
}

export interface ComplianceFlag {
  severity: ComplianceSeverity
  regulation: string
  body: string
}

export interface Counterfactual {
  scenario: string
  outcome: string
}

export interface ScenarioData {
  id: string
  label: string
  timeRange: string
  events: TimelineEvent[]
  variableGroups: Record<string, VariableGroup>
  narratives: Record<string, NarrativeRecord>
}

export type ColumnState =
  | { kind: 'timeline'; id: string; selectedEventId: string | null }
  | { kind: 'variables'; id: string; eventId: string; selectedVarId: string | null }
  | { kind: 'narrative'; id: string; eventId: string; variableId: string; narrativeId: string }

export type ViewMode = 'engineer' | 'regulator' | 'tree'

export type FindingSeverity = 'critical-violation' | 'warning' | 'informational'

export interface Finding {
  id: string
  severity: FindingSeverity
  title: string
  whatHappened: string
  regulation?: string
  recommendation: string
  relatedEventId?: string
  relatedNarrativeId?: string
}

export interface RegulatorData {
  incidentNarrative: string
  findings: Finding[]
}

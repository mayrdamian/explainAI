import type { RegulatorData } from '../types'

export const regulatorData: RegulatorData = {
  incidentNarrative:
    'On 14 May 2026 at 09:12, an autonomous vehicle detected a cyclist riding in the same direction on a narrow road. The vehicle decided to overtake the cyclist and initiated a left-steering maneuver — crossing the road\'s continuous white centerline in the process. Two seconds later, the vehicle aborted the maneuver and returned to its lane under emergency braking. Investigation shows that the system crossed a legally prohibitive road marking, and that the decision to overtake was made before the vehicle confirmed where it needed to go next — a right turn 340 metres ahead that would have made the entire maneuver unnecessary.',

  findings: [
    {
      id: 'F-001',
      severity: 'critical-violation',
      title: 'Prohibited Overtake Across Continuous White Line',
      whatHappened:
        'The vehicle performed an overtake maneuver by crossing a continuous white centerline. Under German traffic law (StVO), a continuous white line is an absolute no-overtake boundary — not a guideline. The vehicle\'s perception system correctly identified the line as continuous (confidence: 97%), but the planning system treated it as a soft cost factor rather than a hard prohibition. The optimizer was therefore able to decide that the benefit of overtaking outweighed the penalty of crossing the line.',
      regulation: 'StVO §41 Abs. 3 (Zeichen 295) · ISO 21448 (SOTIF) §6.4.2',
      recommendation:
        'Continuous white line classification must be encoded as a hard infeasibility constraint in the path planner. No cost-function weight may override it. The distinction between continuous and dashed centerlines must be validated as a mandatory pre-condition before any overtake maneuver is authorised.',
      relatedEventId: 'evt-002',
      relatedNarrativeId: 'narr-line',
    },
    {
      id: 'F-002',
      severity: 'critical-violation',
      title: 'Maneuver Executed Without Confirming Vehicle Destination',
      whatHappened:
        'At the moment the overtake was initiated, the vehicle had not yet confirmed its upcoming route requirement. A right-hand turn was required 340 metres ahead. Had this been checked first, the planning system would have determined that pulling alongside and then overtaking the cyclist — only to turn right shortly after — was geometrically unnecessary and would have placed the vehicle in a conflicting trajectory. The system\'s architecture allowed the lower-level kinematic checks (is there space to overtake?) to complete and commit before the higher-level navigation check (does it make sense to overtake given where we are going?) had finished.',
      regulation: 'ISO 21448 (SOTIF) §6.4 — Functional insufficiency through incomplete specification',
      recommendation:
        'Navigation destination validation must be a synchronous, blocking pre-condition for any lateral maneuver (lane change, overtake). The current architecture must be redesigned so that route-level checks gate, not race against, local kinematic planning.',
      relatedEventId: 'evt-002',
      relatedNarrativeId: 'narr-nav',
    },
    {
      id: 'F-003',
      severity: 'warning',
      title: 'Cyclist Movement Variability Not Accounted For in Clearance Calculation',
      whatHappened:
        'The system calculated a projected side clearance of 1.8 metres between the vehicle and the road boundary during the overtake — above the system\'s internal minimum of 1.5 metres. However, this calculation assumed the cyclist would maintain a fixed lateral position. Cyclists can swerve laterally by ±0.4 metres in normal conditions. Additionally, the road\'s surface camber at this specific segment was not factored in. The effective safety margin was therefore smaller than reported.',
      recommendation:
        'Lateral clearance calculations for overtakes near vulnerable road users must include a dynamic uncertainty envelope based on the obstacle class. For cyclists, a minimum additional buffer of 0.5 metres should be added to account for lateral movement variability before an overtake is considered geometrically safe.',
      relatedEventId: 'evt-002',
      relatedNarrativeId: 'narr-clearance',
    },
  ],
}

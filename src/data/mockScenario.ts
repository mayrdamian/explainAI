import type { ScenarioData } from '../types'

export const scenario: ScenarioData = {
  id: 'SCN-2026-AV-0047',
  label: 'Overtake Abort',
  timeRange: '09:12:01–09:12:06',

  events: [
    {
      id: 'evt-001',
      timestamp: '09:12:01.000',
      timestampMs: 33121000,
      title: 'Object Identified & Path Planning',
      subtitle: 'Biker detected R+12m · Oncoming clear',
      category: 'perception',
      severity: 'info',
      hasDetail: false,
    },
    {
      id: 'evt-002',
      timestamp: '09:12:03.204',
      timestampMs: 33123204,
      title: 'Maneuver Initiated: Overtake',
      subtitle: 'Steer 15° Left · Accelerate · Gear 3→2',
      category: 'control',
      severity: 'warning',
      hasDetail: true,
    },
    {
      id: 'evt-003',
      timestamp: '09:12:05.881',
      timestampMs: 33125881,
      title: 'Maneuver Aborted',
      subtitle: 'Return to lane · Emergency brake −0.8g',
      category: 'abort',
      severity: 'critical',
      hasDetail: false,
    },
  ],

  variableGroups: {
    'evt-002': {
      eventId: 'evt-002',
      sections: [
        {
          id: 'sec-static',
          label: 'Static Environment',
          icon: 'Map',
          variables: [
            {
              id: 'var-road-width',
              key: 'road_width',
              value: '4.0',
              unit: 'm',
              status: 'warning',
              hasNarrative: true,
              narrativeId: 'narr-road',
            },
            {
              id: 'var-center-line',
              key: 'center_line',
              value: 'Continuous White Line',
              status: 'critical',
              hasNarrative: true,
              narrativeId: 'narr-line',
            },
            {
              id: 'var-weather',
              key: 'weather',
              value: 'Sunny / Dry',
              status: 'ok',
              hasNarrative: true,
              narrativeId: 'narr-weather',
            },
          ],
        },
        {
          id: 'sec-dynamic',
          label: 'Dynamic Obstacles',
          icon: 'AlertTriangle',
          variables: [
            {
              id: 'var-biker',
              key: 'biker_proximity',
              value: 'Right +1.2m · same dir · Δv +0.3m/s',
              status: 'warning',
              hasNarrative: true,
              narrativeId: 'narr-biker',
            },
            {
              id: 'var-oncoming',
              key: 'oncoming_traffic',
              value: 'Clear · horizon 80m',
              status: 'ok',
              hasNarrative: true,
              narrativeId: 'narr-oncoming',
            },
            {
              id: 'var-pedestrian',
              key: 'pedestrian_zone',
              value: 'Not detected',
              status: 'ok',
              hasNarrative: true,
              narrativeId: 'narr-ped',
            },
          ],
        },
        {
          id: 'sec-vehicle',
          label: 'Internal Vehicle State',
          icon: 'Car',
          variables: [
            {
              id: 'var-gear-current',
              key: 'current_gear',
              value: '3rd',
              status: 'info',
              hasNarrative: true,
              narrativeId: 'narr-gear',
            },
            {
              id: 'var-gear-target',
              key: 'target_gear',
              value: '2nd (torque demand)',
              status: 'info',
              hasNarrative: true,
              narrativeId: 'narr-gear',
            },
            {
              id: 'var-lateral-clearance',
              key: 'lateral_clearance',
              value: '1.8m projected',
              status: 'warning',
              hasNarrative: true,
              narrativeId: 'narr-clearance',
            },
            {
              id: 'var-nav-dest',
              key: 'nav_destination',
              value: 'Unvalidated at maneuver start',
              status: 'critical',
              hasNarrative: true,
              narrativeId: 'narr-nav',
            },
          ],
        },
      ],
    },
  },

  narratives: {
    'narr-biker': {
      id: 'narr-biker',
      title: 'Biker Proximity Assessment',
      causalNarrative:
        "A cyclist was detected 1.2m to the right of the vehicle traveling in the same direction at near-identical speed (+0.3 m/s relative). The vehicle's trajectory for the overtake maneuver intersects the cyclist's predicted path within 4.1s at current acceleration. The planning module evaluated two options: decelerate and follow, or accelerate and overtake with lateral offset. Overtake was selected based on oncoming clearance (80m horizon) and road width availability.",
      engineerNote: {
        severity: 'critical',
        author: 'S. Meier (Lead Safety Eng.)',
        timestamp: '2026-05-14T14:22:11Z',
        body: "CRITICAL: The sequencing engine evaluated acceleration feasibility before resolving destination coordinates. The navigation validation step (where does the car need to be?) must gate lateral planning before kinematic checks are run. This is an architectural priority inversion.",
      },
      complianceFlag: {
        severity: 'violation',
        regulation: 'StVO §2 Abs. 2 / ISO 21448 §6.4.2',
        body: "The road is 4.0m wide. An overtake was geometrically feasible per road width, but the vehicle crossed a CONTINUOUS WHITE LINE — a structural regulatory boundary condition that must be treated as an absolute constraint, not a soft cost in the planner's objective function. This constraint was absent from the cost model entirely.",
      },
      counterfactual: {
        scenario:
          'If navigation destination had been validated first, the planner would have identified a right-turn requirement 340m ahead, making the overtake geometrically unnecessary.',
        outcome: 'Maneuver would not have been initiated.',
      },
    },

    'narr-line': {
      id: 'narr-line',
      title: 'Center Line Classification',
      causalNarrative:
        'Perception classified the center line as CONTINUOUS WHITE LINE at confidence 0.97. This line type carries a legal no-overtake constraint in the applicable regulatory framework (StVO). The planning module received this classification but did not map it to a hard constraint — it was encoded as a soft penalty (weight: 0.4) in the cost function.',
      complianceFlag: {
        severity: 'violation',
        regulation: 'StVO §41 Abs. 3 (Zeichen 295)',
        body: 'Continuous white line (Zeichen 295) is an absolute no-overtake marker. Must be modeled as a hard constraint (infeasibility boundary), not a weighted cost term. Current implementation allows the optimizer to trade this constraint against speed or clearance gains.',
      },
    },

    'narr-nav': {
      id: 'narr-nav',
      title: 'Navigation Destination Validation Gap',
      causalNarrative:
        'At maneuver initiation (09:12:03.204), the route-level destination check had not completed. The local planner received a green-light from the kinematic feasibility module (sufficient road width, clear oncoming, adequate acceleration margin) and initiated the maneuver before the navigation layer confirmed the destination vector. A right turn was required 340m ahead, which would have invalidated the overtake as unnecessary and geometrically conflicting.',
      engineerNote: {
        severity: 'critical',
        author: 'S. Meier (Lead Safety Eng.)',
        timestamp: '2026-05-14T14:28:05Z',
        body: 'This is the root architectural defect. Navigation validation must be synchronous and blocking for any lateral maneuver initiation. The current async pipeline allows kinematic checks to race ahead of destination resolution.',
      },
    },

    'narr-clearance': {
      id: 'narr-clearance',
      title: 'Projected Lateral Clearance',
      causalNarrative:
        "The lateral clearance model projected 1.8m between the vehicle's left edge and the road boundary at peak lateral offset (15° steer, 4.2s into maneuver). This exceeds the minimum threshold of 1.5m used in the planner. However, this calculation did not account for the cyclist's own lateral movement variance (±0.4m) or road camber at this segment.",
    },

    'narr-road': {
      id: 'narr-road',
      title: 'Road Width Assessment',
      causalNarrative:
        'Road width was measured at 4.0m via LiDAR point-cloud segmentation at the time of maneuver planning. This measurement was used to validate the available lateral space for overtake. The minimum recommended clearance for overtaking a cyclist is 1.5m, placing the feasibility boundary exactly at the measured road width — providing zero geometric margin.',
    },

    'narr-weather': {
      id: 'narr-weather',
      title: 'Weather & Road Conditions',
      causalNarrative:
        'Environmental conditions were classified as Sunny/Dry based on camera luminance analysis and wiper sensor state. Road friction coefficient was estimated at μ=0.8 (nominal dry asphalt). No adverse weather factors contributed to the maneuver decision. These conditions were correctly modeled and are not a factor in this incident.',
    },

    'narr-oncoming': {
      id: 'narr-oncoming',
      title: 'Oncoming Traffic Assessment',
      causalNarrative:
        'No oncoming traffic was detected within the 80m sensor horizon at the time of maneuver initiation. This reading was accurate and correctly factored into the planning decision. Oncoming clearance was one of the three primary factors enabling the overtake decision, and this assessment was valid.',
    },

    'narr-ped': {
      id: 'narr-ped',
      title: 'Pedestrian Zone Detection',
      causalNarrative:
        'No pedestrian zone indicators (signs, markings, or detected pedestrians) were present in the sensor field at the time of the maneuver. This classification was correct and had no bearing on the regulatory violation.',
    },

    'narr-gear': {
      id: 'narr-gear',
      title: 'Transmission State',
      causalNarrative:
        'The vehicle was in 3rd gear at the time of maneuver initiation. A downshift to 2nd was requested by the torque-demand controller to provide the acceleration needed for the overtake. The gear transition is a downstream consequence of the planning decision — not an independent causal factor in this incident.',
    },
  },
}

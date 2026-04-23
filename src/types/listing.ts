// Auto-generated from configs/chimneyadvisor.yaml — do not edit
// Regenerate with: python3 factory.py create --vertical chimneyadvisor

import type { BaseListing } from "./base-listing";

export interface ChimneyadvisorListing extends BaseListing {
  csia_certified?: boolean;
  advanced_certification?: "csia_specialist" | "ncsg_professional" | "fire_certified" | "none";
  services_offered?: Array<"inspection" | "cleaning" | "repair" | "relining" | "waterproofing" | "animal_removal" | "camera_inspection" | "dryer_vent">;
  years_in_business?: number;
  emergency_service?: boolean;
  insurance_accepted?: boolean;
  inspection_types?: Array<"level_1" | "level_2" | "level_3" | "pre_purchase" | "pre_sale">;
  nfpa_compliant?: boolean;
  video_inspection?: boolean;
}

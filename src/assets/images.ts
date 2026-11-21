// Asset module ensuring all media are bundled via ES module imports for GitHub Pages compatibility
import brandLogo from './brand_logo.png';
import brandLogoCompact from './brand_logo_compact.png';
import adelaideLocalGovStructure from './images/adelaide_local_government_structure_1793614827159.jpg';
import adelaideTownHallChamber from './images/adelaide_town_hall_chamber_1793613978251.jpg';
import edzFounderPortrait from './images/edz_founder_office_portrait.png';
import edzFounderPortrait480 from './images/edz_founder_office_portrait_480.webp';
import edzFounderPortrait800 from './images/edz_founder_office_portrait_800.webp';
import edzFounderProfilePortrait from './images/edz_founder_desk_portrait.png';
import edzFounderProfilePortrait480 from './images/edz_founder_desk_portrait_480.webp';
import edzFounderProfilePortrait800 from './images/edz_founder_desk_portrait_800.webp';
import adelaideUrbanConsultation from './images/adelaide_urban_consultation_1793613978118.jpg';
import adelaideCivicCandidateEngagement from './images/adelaide_civic_candidate_engagement_1794199429407.jpg';

export const civicImages = {
  logo: brandLogo,
  logoCompact: brandLogoCompact,
  hero: adelaideLocalGovStructure,
  chamber: adelaideTownHallChamber,
  founder: edzFounderPortrait,
  founder400: edzFounderPortrait480,
  founder800: edzFounderPortrait800,
  founderProfile: edzFounderProfilePortrait,
  founderProfile400: edzFounderProfilePortrait480,
  founderProfile800: edzFounderProfilePortrait800,
  consultation: adelaideUrbanConsultation,
  candidateEngagement: adelaideCivicCandidateEngagement,
};

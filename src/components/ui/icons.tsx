import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { ComponentType } from "react";
import {
  faArrowLeft,
  faArrowRight,
  faArrowTrendUp,
  faArrowsRotate,
  faBars,
  faBolt,
  faBriefcase,
  faBullseye,
  faBuilding,
  faCertificate,
  faChartColumn,
  faCheck,
  faCirclePlus,
  faCircleUser,
  faClock,
  faCloud,
  faCode,
  faCodeBranch,
  faCompass,
  faCopy,
  faCube,
  faDatabase,
  faDesktop,
  faDiagramProject,
  faDraftingCompass,
  faEnvelope,
  faFlask,
  faFont,
  faFolderOpen,
  faGaugeHigh,
  faGraduationCap,
  faHandshake,
  faHardDrive,
  faLayerGroup,
  faLocationDot,
  faLock,
  faMagnifyingGlass,
  faMicrochip,
  faPaperPlane,
  faPalette,
  faPlus,
  faScaleBalanced,
  faTableCellsLarge,
  faTerminal,
  faTriangleExclamation,
  faUser,
  faUserShield,
  faUsers,
  faVideo,
  faWandMagicSparkles,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import {
  faGithub,
  faLinkedinIn,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";
import { faEnvelope as faEnvelopeRegular } from "@fortawesome/free-regular-svg-icons";

export interface ThemeIconProps {
  className?: string;
}

function createIcon(
  name: string,
  icon: IconDefinition,
  defaultClassName = "h-4 w-4",
): ComponentType<ThemeIconProps> {
  return Object.assign(
    ({ className = defaultClassName }: ThemeIconProps) => (
      <FontAwesomeIcon
        icon={icon}
        className={className}
        aria-hidden="true"
      />
    ),
    { displayName: name },
  );
}

export const WhatsAppIcon = createIcon("WhatsAppIcon", faWhatsapp);
export const GitHubIcon = createIcon("GitHubIcon", faGithub);
export const LinkedInIcon = createIcon("LinkedInIcon", faLinkedinIn);

export const ArrowRightIcon = createIcon("ArrowRightIcon", faArrowRight);
export const ArrowLeftIcon = createIcon("ArrowLeftIcon", faArrowLeft);
export const ArrowUpRightIcon = createIcon(
  "ArrowUpRightIcon",
  faArrowRight,
);
export const PlusIcon = createIcon("PlusIcon", faPlus);
export const CopyIcon = createIcon("CopyIcon", faCopy);
export const CheckIcon = createIcon("CheckIcon", faCheck);
export const MenuIcon = createIcon("MenuIcon", faBars, "h-5 w-5");
export const CloseIcon = createIcon("CloseIcon", faXmark, "h-5 w-5");
export const ReplayIcon = createIcon("ReplayIcon", faArrowsRotate, "h-3.5 w-3.5");
export const TerminalIcon = createIcon("TerminalIcon", faTerminal);
export const SendIcon = createIcon("SendIcon", faPaperPlane);
export const MapPinIcon = createIcon("MapPinIcon", faLocationDot);
export const FolderIcon = createIcon("FolderIcon", faFolderOpen);
export const SurveillanceIcon = createIcon("SurveillanceIcon", faVideo);
export const LegalIcon = createIcon("LegalIcon", faScaleBalanced);
export const LabIcon = createIcon("LabIcon", faFlask);
export const PipelineIcon = createIcon("PipelineIcon", faDiagramProject);
export const CodeIcon = createIcon("CodeIcon", faCode);
export const AddProjectIcon = createIcon("AddProjectIcon", faCirclePlus);
export const FullStackIcon = createIcon("FullStackIcon", faLayerGroup);
export const AiChipIcon = createIcon("AiChipIcon", faMicrochip);
export const PerformanceIcon = createIcon("PerformanceIcon", faGaugeHigh);
export const Web3Icon = createIcon("Web3Icon", faCube);
export const TeamLeadIcon = createIcon("TeamLeadIcon", faUsers);
export const EngagementIcon = createIcon("EngagementIcon", faHandshake);
export const FrontendIcon = createIcon("FrontendIcon", faDesktop);
export const BackendIcon = createIcon("BackendIcon", faHardDrive);
export const DatabaseIcon = createIcon("DatabaseIcon", faDatabase);
export const DeliveryIcon = createIcon("DeliveryIcon", faCodeBranch);
export const CertificateIcon = createIcon("CertificateIcon", faCertificate);
export const CloudIcon = createIcon("CloudIcon", faCloud);
export const SparkleIcon = createIcon("SparkleIcon", faWandMagicSparkles);
export const ShieldIcon = createIcon("ShieldIcon", faUserShield);
export const LockIcon = createIcon("LockIcon", faLock);
export const CompassIcon = createIcon("CompassIcon", faCompass);
export const SearchIcon = createIcon("SearchIcon", faMagnifyingGlass);
export const ShapeIcon = createIcon("ShapeIcon", faDraftingCompass);
export const ImproveIcon = createIcon("ImproveIcon", faArrowTrendUp);
export const EducationIcon = createIcon(
  "EducationIcon",
  faGraduationCap,
  "h-5 w-5",
);
export const PortraitIcon = createIcon("PortraitIcon", faUser, "h-8 w-8");
export const RoleIcon = createIcon("RoleIcon", faCircleUser);
export const ClientIcon = createIcon("ClientIcon", faBuilding);
export const TargetIcon = createIcon("TargetIcon", faBullseye);
export const OutcomeIcon = createIcon("OutcomeIcon", faChartColumn);
export const ClockIcon = createIcon("ClockIcon", faClock, "h-3.5 w-3.5");
export const CareerIcon = createIcon("CareerIcon", faBriefcase);
export const PaletteIcon = createIcon("PaletteIcon", faPalette);
export const TypographyIcon = createIcon("TypographyIcon", faFont);
export const LayoutIcon = createIcon("LayoutIcon", faTableCellsLarge);
export const MotionIcon = createIcon("MotionIcon", faBolt);
export const RulesIcon = createIcon(
  "RulesIcon",
  faTriangleExclamation,
);

export function MailIcon({
  className = "h-4 w-4",
  weight = "solid",
}: ThemeIconProps & { weight?: "solid" | "regular" }) {
  return (
    <FontAwesomeIcon
      icon={weight === "regular" ? faEnvelopeRegular : faEnvelope}
      className={className}
      aria-hidden="true"
    />
  );
}

import { ReactElement } from 'react';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import CampaignIcon from '@mui/icons-material/Campaign';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import LaptopMacIcon from '@mui/icons-material/LaptopMac';
import LocalCafeIcon from '@mui/icons-material/LocalCafe';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import PaletteIcon from '@mui/icons-material/Palette';
import SchoolIcon from '@mui/icons-material/School';

export const iconsList: Record<string, ReactElement> = {
  laptop: <LaptopMacIcon color="primary" />,
  palette: <PaletteIcon color="primary" />,
  megaphone: <CampaignIcon color="primary" />,
  finance: <AccountBalanceIcon color="primary" />,
  book: <SchoolIcon color="primary" />,
  health: <LocalHospitalIcon color="primary" />,
  truck: <LocalShippingIcon color="primary" />,
  coffee: <LocalCafeIcon color="primary" />,
  default: <HelpOutlineIcon color="primary" />,

};

// console.log(Icon.);
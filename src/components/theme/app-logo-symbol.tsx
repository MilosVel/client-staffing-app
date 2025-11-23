import staffingCompanyLogoDark from '@/assets/company-dark.png';
import staffingCompanyLogoWhite from '@/assets/company.png';
import { useThemeData } from '@/store';

export function AppLogoSymbol() {
  const { isDarkMode } = useThemeData();

  const logo = isDarkMode
    ? staffingCompanyLogoWhite
    : staffingCompanyLogoDark;

  return (
    <img
      loading="lazy"
      src={logo}
      alt=" company logo"
      className="w-full"
    />
  );
}

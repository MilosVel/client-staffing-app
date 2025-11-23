import staffingCompanyLogoDark from '@/assets/company-dark.png';
import staffingCompanyLogoWhite from '@/assets/company.png';
import staffingCompanyLogoMobileSymbolWhite from '@/assets/logo-white.png';
import { useThemeData } from '@/store';
import { cn } from '@/utils/theme';

type AppLogoProps = {
  className?: string;
  loadSymbol?: boolean;
};

export function AppLogo({ className, loadSymbol = false }: AppLogoProps) {
  const { isDarkMode } = useThemeData();

  let logo = '';

  if (loadSymbol) {
    logo = staffingCompanyLogoMobileSymbolWhite;
  } else {
    logo = isDarkMode ? staffingCompanyLogoWhite : staffingCompanyLogoDark;
  }

  return (
    <div className="flex items-center justify-center">
      <img
        src={logo}
        loading="lazy"
        alt="staffing  company logo"
        className={cn('h-12 object-contain', className, {
          'xl:h-8': loadSymbol,
        })}
      />
    </div>
  );
}

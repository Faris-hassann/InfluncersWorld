import { createContext, useContext, type AnchorHTMLAttributes, type MouseEvent } from 'react';
import { useLanguage } from './language';

export type Navigate = (href: string, event?: MouseEvent<HTMLAnchorElement>, options?: { keepScroll?: boolean }) => void;

export const NavigationContext = createContext<Navigate>(() => {});
export const useNavigate = () => useContext(NavigationContext);

/** Internal link: localised href, client-side navigation. */
export function Link({
  href,
  onClick,
  ...rest
}: Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & { href: string }) {
  const { lh } = useLanguage();
  const navigate = useNavigate();
  return (
    <a
      {...rest}
      href={lh(href)}
      onClick={(event) => {
        onClick?.(event);
        navigate(href, event);
      }}
    />
  );
}

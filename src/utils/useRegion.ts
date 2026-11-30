import { useEffect, useState } from 'react';

const EUROPE = [
  'AT','BE','BG','CY','CZ','DE','DK','EE','ES','FI','FR','GR','HR','HU','IE','IT','LT','LU','LV',
  'MT','NL','PL','PT','RO','SE','SI','SK','NO','CH','IS','LI','GB',
];

let cached: Promise<boolean> | null = null;

/** true when the visitor appears to be in Europe; one lookup shared by every component. */
export function useIsEurope(): boolean {
  const [isEurope, setIsEurope] = useState(false);
  useEffect(() => {
    if (!cached) {
      cached = fetch('https://ipapi.co/json/')
        .then((r) => r.json())
        .then((d) => typeof d?.country_code === 'string' && EUROPE.includes(d.country_code))
        .catch(() => false);
    }
    let live = true;
    cached.then((v) => { if (live) setIsEurope(v); });
    return () => { live = false; };
  }, []);
  return isEurope;
}

export const WORK_AUTH = {
  us: 'US citizen. Full right to work in the United States, no sponsorship needed.',
  eu: 'Hungarian (EU) citizen. Full right to work across the EU/EEA, and eligible for Switzerland via the EU/EFTA route. No sponsorship needed.',
};

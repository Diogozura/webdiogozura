import { BoltIcon, ChartBarIcon, GlobeIcon, SignalIcon } from './Icons';

export const SERVICE_ICONS: Record<string, typeof GlobeIcon> = {
  sites: GlobeIcon,
  telecom: SignalIcon,
  posicionamento: ChartBarIcon,
  sistemas: BoltIcon,
};

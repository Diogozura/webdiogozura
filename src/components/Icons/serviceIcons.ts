import { BoltIcon, ChartBarIcon, FlowIcon, GlobeIcon, RobotIcon, SignalIcon } from './Icons';

export const SERVICE_ICONS: Record<string, typeof GlobeIcon> = {
  ia: RobotIcon,
  automacao: FlowIcon,
  sistemas: ChartBarIcon,
  sites: GlobeIcon,
  provedores: SignalIcon,
  bolt: BoltIcon,
};

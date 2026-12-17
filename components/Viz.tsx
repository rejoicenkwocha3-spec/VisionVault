import { CurateViz, DotsViz, EvalViz, LidarViz, ScenePanel } from './visuals';
import type { Viz } from '@/lib/pages';
export default function VizBlock({ kind, className = 'aspect-[4/3] w-full' }: { kind: Viz; className?: string }) {
  if (kind === 'lidar') return <LidarViz className={className} />;
  if (kind === 'curate') return <CurateViz className={className} />;
  if (kind === 'eval') return <EvalViz className={className} />;
  if (kind === 'dots') return <DotsViz className={`${className} rounded-2xl`} />;
  return <ScenePanel kind={kind} className={className} />;
}

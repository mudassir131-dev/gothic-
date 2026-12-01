import { MouseFollowModel } from './MouseFollowModel';

export function ContactGlobe() {
  return (
    <MouseFollowModel
      src="/contact-model.glb"
      alt="3D character model on Contact page"
      baseAzimuthDeg={180}
      polarDeg={82}
      radius="118%"
      fieldOfView="32deg"
      shadowIntensity="0.35"
      rotationPerSecond="18deg"
      className="h-[360px] sm:h-[440px] lg:h-[520px]"
    />
  );
}

import { MouseFollowModel } from './MouseFollowModel';

export function HeroVisual() {
  return (
    <MouseFollowModel
      src="/hero-model.glb"
      alt="3D character model following mouse movement"
      baseAzimuthDeg={180}
      polarDeg={84}
      radius="122%"
      maxYawDeg={28}
      fieldOfView="32deg"
      className="h-[460px] sm:h-[540px] lg:h-[620px]"
    />
  );
}

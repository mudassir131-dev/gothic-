import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface MouseFollowModelProps {
  src: string;
  alt: string;
  baseAzimuthDeg: number;
  polarDeg: number;
  radius: string;
  maxYawDeg?: number;
  fieldOfView?: string;
  orientation?: string;
  shadowIntensity?: string;
  rotationPerSecond?: string;
  forceBlack?: boolean;
  className?: string;
}

interface ModelViewerMaterial {
  pbrMetallicRoughness?: {
    setBaseColorFactor?: (rgba: [number, number, number, number]) => void;
  };
  setEmissiveFactor?: (rgb: [number, number, number]) => void;
}

interface ModelViewerElement extends HTMLElement {
  model?: {
    materials?: ModelViewerMaterial[];
  };
}

export function MouseFollowModel({
  src,
  alt,
  baseAzimuthDeg,
  polarDeg,
  radius,
  fieldOfView = '32deg',
  orientation,
  shadowIntensity = '0.35',
  rotationPerSecond = '18deg',
  forceBlack = false,
  className = '',
}: MouseFollowModelProps) {
  const prefersReducedMotion = useReducedMotion();
  const viewerRef = useRef<ModelViewerElement | null>(null);

  useEffect(() => {
    const el = viewerRef.current;
    if (!el || !forceBlack) return;

    const applyBlackLines = () => {
      const materials = el.model?.materials;
      if (!materials) return;
      for (const mat of materials) {
        // Keep sphere surface dark and tame emissiveStrength: 10 so only crisp lines glow,
        // then CSS invert + multiply turns the glowing lines into sharp black lines on white.
        mat.pbrMetallicRoughness?.setBaseColorFactor?.([0.01, 0.01, 0.01, 1]);
        mat.setEmissiveFactor?.([0.08, 0.08, 0.08]);
      }
    };

    el.addEventListener('load', applyBlackLines);
    if (el.model) applyBlackLines();

    return () => {
      el.removeEventListener('load', applyBlackLines);
    };
  }, [forceBlack, src]);

  return (
    <div className={`relative mx-auto flex w-full items-center justify-center overflow-visible ${className}`}>
      <model-viewer
        ref={(node: HTMLElement | null) => {
          viewerRef.current = node as ModelViewerElement | null;
        }}
        src={src}
        alt={alt}
        camera-controls
        disable-zoom
        disable-pan
        auto-rotate={!prefersReducedMotion}
        auto-rotate-delay={0}
        rotation-per-second={rotationPerSecond}
        bounds="tight"
        orientation={orientation}
        camera-target="auto auto auto"
        camera-orbit={`${baseAzimuthDeg}deg ${polarDeg}deg ${radius}`}
        min-camera-orbit={`auto ${polarDeg}deg auto`}
        max-camera-orbit={`auto ${polarDeg}deg auto`}
        field-of-view={fieldOfView}
        shadow-intensity={shadowIntensity}
        shadow-softness="0.85"
        exposure={forceBlack ? '0.65' : '1.08'}
        interaction-prompt="none"
        loading="eager"
        style={{
          width: '100%',
          height: '100%',
          backgroundColor: 'transparent',
          border: 'none',
          outline: 'none',
          filter: forceBlack ? 'grayscale(100%) invert(100%) contrast(2.2)' : undefined,
          mixBlendMode: forceBlack ? 'multiply' : undefined,
        }}
      >
        <div slot="progress-bar" style={{ display: 'none' }} />
      </model-viewer>
    </div>
  );
}

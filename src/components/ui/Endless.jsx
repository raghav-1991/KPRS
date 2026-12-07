import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

/*
 * Endless – 3D image corridor (ported from the 21st.dev "endless" component).
 * Photos fly towards the viewer on two angled walls (left / right) in an endless loop.
 * Anything passed as `children` sits centred on top (title, text, buttons).
 *
 * Props
 *  - images:  [{ src, alt }] – works best with 10–14 images
 *  - aspect:  width / height of each photo plane (KPRS gallery photos are 428×295 → ~1.45)
 *  - label:   accessible name of the section
 *  - as:      root element (default 'section'; use 'div' when it sits inside another section)
 *  - onImageClick(image, index): makes each photo a button (e.g. to open a lightbox).
 *    The corridor holds still while a photo is hovered or focused.
 *
 * Plane size and wall spacing follow the component's own width (not the window), so it also
 * works inside a container / panel.
 *
 * The loop pauses while the section is off screen, and stays still for prefers-reduced-motion.
 * Styles: src/styles/_endless.scss
 */

const Z_FAR = -2400;
const Z_NEAR = 780;
const RANGE = Z_NEAR - Z_FAR;
const DURATION = 16; // seconds for one photo to travel the whole corridor
const FADE_IN = 0.06;
const FADE_OUT = 0.04;

function opacityForProgress(progress) {
  if (progress < FADE_IN) return Math.max(0, progress / FADE_IN);
  if (progress > 1 - FADE_OUT) return Math.max(0, (1 - progress) / FADE_OUT);
  return 1;
}

/** Fade the whole plane (frame included); nearly invisible planes don't catch clicks. */
function setFade(plane, progress) {
  const o = opacityForProgress(progress);
  plane.style.opacity = String(o);
  plane.style.pointerEvents = o < 0.3 ? 'none' : '';
}

function getLayout(width, aspect) {
  // Capped close to the photos' real width (428 px) so they stay sharp.
  const planeW = width < 768 ? Math.min(width * 0.42, 260) : Math.min(width * 0.28, 400);
  return { planeW, planeH: planeW / aspect, offsetX: width * 0.33, angle: 24 };
}

export default function Endless({
  images = [],
  aspect = 4 / 3,
  label = 'Image gallery',
  as: Tag = 'section',
  className = '',
  onImageClick,
  children,
}) {
  const rootRef = useRef(null);
  const worldRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const world = worldRef.current;
    if (!root || !world) return undefined;

    const planes = Array.from(world.querySelectorAll('.k-endless-plane'));
    const total = planes.length;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const tweens = [];

    gsap.set(world, { force3D: true });

    const applyLayout = () => {
      const { planeW, planeH, offsetX, angle } = getLayout(root.clientWidth || window.innerWidth, aspect);
      planes.forEach((plane, index) => {
        const isLeft = index % 2 === 0;
        plane.style.width = `${planeW}px`;
        plane.style.height = `${planeH}px`;
        gsap.set(plane, {
          xPercent: -50,
          yPercent: -50,
          x: isLeft ? -offsetX : offsetX,
          y: 0,
          rotationY: isLeft ? angle : -angle,
          force3D: true,
        });
      });
    };

    applyLayout();

    planes.forEach((plane, index) => {
      const startProgress = index / total;

      gsap.set(plane, { z: Z_FAR + startProgress * RANGE });
      setFade(plane, startProgress);
      plane.style.zIndex = String(Math.round(startProgress * 1000));

      if (reduceMotion) return;

      const tween = gsap.fromTo(
        plane,
        { z: Z_FAR },
        {
          z: Z_NEAR,
          duration: DURATION,
          ease: 'none',
          repeat: -1,
          immediateRender: false,
          paused: true,
          onUpdate() {
            const progress = this.progress();
            setFade(plane, progress);
            plane.style.zIndex = String(Math.round(progress * 1000));
          },
        },
      );

      tween.progress(startProgress);
      tweens.push(tween);
    });

    // Only animate while the corridor is on screen, and hold still while a photo is
    // hovered or focused (so it is easy to click).
    let inView = false;
    let held = false;
    const sync = () => tweens.forEach((t) => (inView && !held ? t.play() : t.pause()));
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        sync();
      },
      { threshold: 0 },
    );
    if (tweens.length) observer.observe(root);

    const onOver = (e) => {
      held = !!e.target.closest?.('.k-endless-plane');
      sync();
    };
    const onOut = (e) => {
      held = !!e.relatedTarget?.closest?.('.k-endless-plane');
      sync();
    };
    world.addEventListener('pointerover', onOver);
    world.addEventListener('pointerout', onOut);
    world.addEventListener('focusin', onOver);
    world.addEventListener('focusout', onOut);

    const resizer = new ResizeObserver(applyLayout);
    resizer.observe(root);

    return () => {
      observer.disconnect();
      resizer.disconnect();
      world.removeEventListener('pointerover', onOver);
      world.removeEventListener('pointerout', onOut);
      world.removeEventListener('focusin', onOver);
      world.removeEventListener('focusout', onOut);
      tweens.forEach((t) => t.kill());
      gsap.killTweensOf(planes);
    };
  }, [images, aspect]);

  return (
    <Tag ref={rootRef} className={`k-endless ${className}`.trim()} aria-label={label}>
      <div className="k-endless-scene" aria-hidden={onImageClick ? undefined : 'true'}>
        <div className="k-endless-world" ref={worldRef}>
          {images.map((img, i) =>
            onImageClick ? (
              <button
                type="button"
                className="k-endless-plane is-clickable"
                key={img.src}
                aria-label={`Open photo: ${img.alt || img.title || i + 1}`}
                onClick={() => onImageClick(img, i)}
              >
                <img src={img.src} alt="" loading="lazy" decoding="async" draggable={false} />
              </button>
            ) : (
              <div className="k-endless-plane" key={img.src}>
                <img src={img.src} alt="" loading="lazy" decoding="async" draggable={false} />
              </div>
            ),
          )}
        </div>
      </div>
      {children && <div className="k-endless-content">{children}</div>}
    </Tag>
  );
}

export { Endless as Component };

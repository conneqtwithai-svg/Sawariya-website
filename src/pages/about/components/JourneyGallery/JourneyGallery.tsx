import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { InertiaPlugin } from 'gsap/InertiaPlugin';
import { JourneyCard } from './JourneyCard';
import styles from './JourneyGallery.module.css';
import airtel from './Journeyimages/Airtel.png';
import enterprise from './Journeyimages/Enterprise.png';
import railtel from './Journeyimages/Railtel.png';
import bacl from './Journeyimages/Bacl.png';
import custom from './Journeyimages/custom.png';
import ai from './Journeyimages/ai.png';
import saas from './Journeyimages/saas.png';
import automation from './Journeyimages/automation.png';
import agent from './Journeyimages/agent.png';
// Register GSAP plugins
gsap.registerPlugin(Draggable, InertiaPlugin);

const milestones = [
  {
    year: "2024",
    title: "Started as Banking Partner",
    description: "Established enterprise banking partnership with Airtel Payments Bank.",
    image: airtel,
  },
  {
    year: "2024",
    title: "Enterprise Services",
    description: "Expanded into enterprise technology consulting and automation.",
    image: enterprise,
  },
  {
    year: "2024",
    title: "RailTel VSS Project",

    description: "Successfully worked with RailTel Corporation of India Ltd.",
    image: railtel,
  },
  {
    year: "2025",
    title: "Bajaj Auto Credit Ltd.",
    description: "Official Collection Agency Partner.",
    image: bacl,
  },
  {
    year: "2025",
    title: "Custom Web & Apps",
    description: "Started enterprise website and mobile application development.",
    image: custom,
  },
  {
    year: "2026",
    title: "AI Automation",
    description: "Providing enterprise AI automation solutions.",
    image: ai,
  },
  {
    year: "2026",
    title: "Custom SaaS",
    description: "Building enterprise SaaS platforms.",
    image: saas,
  },
  {
    year: "2026",
    title: "Enterprise AI Ecosystems",
    description: "Building complete AI ecosystems.",
    image: automation,
  },
  {
    year: "2026",
    title: "AI Business Agents",
    description: "Creating intelligent AI agents for business growth.",
    image: agent,
  }
];

export const JourneyGallery: React.FC = () => {
  const ribbonRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ribbon = ribbonRef.current;
    if (!ribbon) return;

    const cards = Array.from(ribbon.children) as HTMLElement[];
    const initMarquee = () => {
      // Initialize the horizontal loop
      const loop = horizontalLoop(cards, {
        repeat: -1,
        speed: 0.8,
        draggable: true,
        inertia: true,
        paddingRight: 40 // Matches the CSS gap
      });

      // Wheel support for infinite scrolling
      const handleWheel = (e: WheelEvent) => {
        // e.preventDefault(); // Optional: prevent page scroll
        const isHorizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
        const delta = isHorizontal ? e.deltaX : e.deltaY;

        gsap.to(loop, {
          timeScale: delta > 0 ? 1 : -1,
          duration: 0.3,
          overwrite: true
        });
      };

      ribbon.addEventListener('wheel', handleWheel, { passive: true });

      return () => {
        loop.kill();
        ribbon.removeEventListener('wheel', handleWheel);
      };
    };

    // Improved initialization: Wait for images to load AND decode
    const images = Array.from(ribbon.querySelectorAll('img'));
    let isMounted = true;

    const prepareAndInit = async () => {
      try {
        await Promise.all(
          images.map(img => {
            if (img.complete) return img.decode().catch(() => {});
            return new Promise(resolve => {
              img.onload = () => img.decode().then(resolve).catch(resolve);
              img.onerror = resolve;
            });
          })
        );

        if (isMounted) {
          // Double requestAnimationFrame to ensure the browser has settled layout
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              if (isMounted) initMarquee();
            });
          });
        }
      } catch (err) {
        if (isMounted) initMarquee();
      }
    };

    prepareAndInit();

    return () => {
      isMounted = false;
    };

  }, []);
 const loopCards = [
  ...milestones,
  ...milestones,
  ...milestones
];
  return (
    <section className={styles.journey}>
      <div className={styles.header}>
        <span className={styles.label}>OUR JOURNEY</span>
        <h2 className={styles.heading}>From Banking Partnerships to AI Innovation</h2>
        <p className={styles.description}>
          Our evolution from a collection partner into an enterprise AI software company
          focused on building the future of intelligent business automation.
        </p>
      </div>

      <div className={styles.galleryStage}>
        <div className={styles.galleryMask}>
          <div className={styles.galleryRibbon} ref={ribbonRef}>
            {loopCards.map((item, index) => (
              <JourneyCard
                key={`${item.title}-${index}`}
                year={item.year}
                title={item.title}
                description={item.description}
                image={item.image}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

/*
  Standard GSAP horizontalLoop helper function
  Matches "existing helper" requirements: scrolls, drags, loops infinitely.
*/
function horizontalLoop(items: HTMLElement[], config: any) {
  items = gsap.utils.toArray(items);
  config = config || {};
  let tl = gsap.timeline({
      repeat: config.repeat,
      paused: config.paused,
      defaults: { ease: "none" },
      onReverseComplete: () => tl.totalTime(tl.rawTime() + tl.duration() * 100)
    }),
    length = items.length,
    startX = items[0].offsetLeft,
    times: number[] = [],
    widths: number[] = [],
    xPercents: number[] = [],
    curIndex = 0,
    pixelsPerSecond = (config.speed || 1) * 100,
    snap = config.snap === false ? (v: any) => v : gsap.utils.snap(config.snap || 1),
    totalWidth: number,
    curX: number,
    distanceToStart: number,
    distanceToLoop: number,
    item: HTMLElement,
    i: number;

  gsap.set(items, {
    xPercent: (i, el) => {
      let w = widths[i] = parseFloat(gsap.getProperty(el, "width", "px") as string);
      xPercents[i] = snap(parseFloat(gsap.getProperty(el, "x", "px") as string) / w * 100 + (gsap.getProperty(el, "xPercent") as number));
      return xPercents[i];
    }
  });
  gsap.set(items, { x: 0 });

  totalWidth = items[length - 1].offsetLeft + xPercents[length - 1] / 100 * widths[length - 1] - startX + items[length - 1].offsetWidth * (gsap.getProperty(items[length - 1], "scaleX") as number) + (parseFloat(config.paddingRight) || 0);

  for (i = 0; i < length; i++) {
    item = items[i];
    curX = xPercents[i] / 100 * widths[i];
    distanceToStart = item.offsetLeft - startX + curX;
    distanceToLoop = distanceToStart + widths[i] * (gsap.getProperty(item, "scaleX") as number);
    tl.to(item, { xPercent: snap((curX - distanceToLoop) / widths[i] * 100), duration: distanceToLoop / pixelsPerSecond }, 0)
      .fromTo(item, { xPercent: snap((curX - distanceToLoop + totalWidth) / widths[i] * 100) }, { xPercent: xPercents[i], duration: (curX - distanceToLoop + totalWidth - curX) / pixelsPerSecond, immediateRender: false }, distanceToLoop / pixelsPerSecond)
      .add("label" + i, distanceToStart / pixelsPerSecond);
    times[i] = distanceToStart / pixelsPerSecond;
  }

  function toIndex(index: number, vars: any) {
    vars = vars || {};
    (Math.abs(index - curIndex) > length / 2) && (index += index > curIndex ? -length : length);
    let newIndex = gsap.utils.wrap(0, length, index),
      time = times[newIndex];
    if (time > tl.time() !== index > curIndex) {
      vars.modifiers = { time: gsap.utils.wrap(0, tl.duration()) };
      time = tl.duration() + (index > curIndex ? time : -time);
    }
    curIndex = newIndex;
    vars.overwrite = true;
    return tl.animateTo(time, vars);
  }

  tl.next = (vars: any) => toIndex(curIndex + 1, vars);
  tl.prev = (vars: any) => toIndex(curIndex - 1, vars);
  tl.current = () => curIndex;
  tl.toIndex = (index: number, vars: any) => toIndex(index, vars);
  tl.updateIndex = () => curIndex = Math.round(tl.progress() * items.length);
  tl.times = times;
  tl.progress(1, true).progress(0, true);

  if (config.reversed) {
    if (tl.vars.onReverseComplete) {
      tl.vars.onReverseComplete();
    }
    tl.reverse();
  }
if (config.draggable && typeof Draggable !== "undefined") {

  let proxy = document.createElement("div");

  let ratio = 1 / totalWidth;
  let startProgress = 0;

  const align = () => {
    tl.progress(
      gsap.utils.wrap(
        0,
        1,
        startProgress - (gsap.getProperty(proxy, "x") as number) * ratio
      )
    );
  };
  const syncIndex = () => {
    (tl as any).updateIndex();
  };
  const draggable = Draggable.create(proxy, {
    trigger: items[0].parentNode as HTMLElement,
    type: "x",

    inertia: true,

    overshotTolerance: 0,

    onPress() {
      startProgress = tl.progress();
      gsap.set(proxy, { x: 0 });
      tl.pause();
    },

    onDrag: align,
    onThrowUpdate: align,
    onRelease() {
      syncIndex();

      if (config.onRelease) {
        config.onRelease();
      }
    },
    onThrowComplete() {
      syncIndex();

      tl.play();

      if (config.onThrowComplete) {
        config.onThrowComplete();
      }
    }

  })[0];

  (tl as any).draggable = draggable;
}

  return tl;
}

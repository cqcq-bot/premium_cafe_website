import { motion, type MotionValue, useTransform } from "framer-motion";

import styles from "./hero.module.css";

const beans = [
  [-24, -29, 0.7, 0.72, 1.8], [24, -25, 0.58, 0.62, 0.2], [35, -4, 0.42, 0.48, 2.6],
  [-35, 3, 0.52, 0.56, 1.2], [-25, 26, 0.62, 0.66, 3.4], [26, 29, 0.48, 0.54, 2.2],
  [43, 17, 0.3, 0.36, 0.8], [-43, -13, 0.34, 0.4, 3.8], [13, -38, 0.25, 0.3, 4.2],
  [-9, 39, 0.3, 0.34, 1.6], [48, -31, 0.2, 0.28, 2.9], [-48, 30, 0.22, 0.3, 0.4],
] as const;

type CoffeeBeansProps = { x: MotionValue<number>; y: MotionValue<number>; scrollProgress: MotionValue<number> };
type BeanStyle = React.CSSProperties & Record<`--${string}`, string | number>;

export function CoffeeBeans({ x, y, scrollProgress }: CoffeeBeansProps) {
  const spread = useTransform(scrollProgress, [0, 0.85], [0, 1]);
  const opacity = useTransform(scrollProgress, [0, 0.72, 1], [1, 0.3, 0]);
  const blur = useTransform(scrollProgress, (value) => `blur(${value * 5}px)`);

  return (
    <motion.div className={styles.beans} style={{ x, y, opacity, filter: blur, "--bean-spread": spread } as unknown as BeanStyle}>
      {beans.map(([left, top, scale, opacity, delay], index) => {
        const style: BeanStyle = {
          "--bean-left": `${left}%`, "--bean-top": `${top}%`, "--bean-scale": scale,
          "--bean-opacity": opacity, "--bean-delay": `${delay}s`, "--bean-index": index,
          "--bean-direction": index % 2 === 0 ? -1 : 1,
        };
        return <motion.span className={styles.bean} key={`${left}-${top}`} style={style} initial={{ opacity: 0 }} animate={{ opacity }} exit={{ opacity: 0 }} />;
      })}
      <motion.div className={styles.beanScatter} style={{ opacity: scrollProgress }} />
    </motion.div>
  );
}

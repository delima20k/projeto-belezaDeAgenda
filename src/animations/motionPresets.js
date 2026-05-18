class MotionPresets {
  static fadeUp(delay = 0) {
    return {
      initial: { opacity: 0, y: 28 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, amount: 0.25 },
      transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1], delay }
    };
  }

  static softScale(delay = 0) {
    return {
      initial: { opacity: 0, scale: 0.94 },
      animate: { opacity: 1, scale: 1 },
      transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1], delay }
    };
  }
}

export default MotionPresets;

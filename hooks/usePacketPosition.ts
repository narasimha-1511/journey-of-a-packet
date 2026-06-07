"use client";

import { useTransform, useSpring, MotionValue } from "framer-motion";
import { packetWaypoints } from "@/lib/packetWaypoints";

export function usePacketPosition(scrollYProgress: MotionValue<number>) {
  const fractions = packetWaypoints.map((w) => w.scrollFraction);
  const xValues = packetWaypoints.map((w) => w.x);
  const yValues = packetWaypoints.map((w) => w.y);
  const rotations = packetWaypoints.map((w) => w.rotation);
  const scales = packetWaypoints.map((w) => w.scale);

  const rawX = useTransform(scrollYProgress, fractions, xValues);
  const rawY = useTransform(scrollYProgress, fractions, yValues);
  const rawRotation = useTransform(scrollYProgress, fractions, rotations);
  const rawScale = useTransform(scrollYProgress, fractions, scales);

  const springConfig = { stiffness: 60, damping: 18, mass: 0.8 };

  const x = useSpring(rawX, springConfig);
  const y = useSpring(rawY, springConfig);
  const rotation = useSpring(rawRotation, { stiffness: 100, damping: 25 });
  const scale = useSpring(rawScale, { stiffness: 120, damping: 20 });

  return { x, y, rotation, scale };
}

import { Layers, Truck, Handshake, HardHat, MapPin, Boxes, type LucideProps } from "lucide-react";

const map = { layers: Layers, truck: Truck, handshake: Handshake, hardhat: HardHat, pin: MapPin, boxes: Boxes };
export type IconName = keyof typeof map;

export function Icon({ name, ...p }: { name: IconName } & LucideProps) {
  const C = map[name];
  return <C strokeWidth={1.5} aria-hidden {...p} />;
}

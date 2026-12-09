export const processSteps = [
  { title: "Raw Material Selection", text: "Fly ash and other inputs are chosen and checked before they enter production." },
  { title: "Material Proportioning", text: "Inputs are measured out in the proportions the mix requires." },
  { title: "Mixing", text: "Materials are blended into a uniform mix with the right moisture." },
  { title: "Moulding and Compression", text: "The mix is pressed in moulds to form bricks of consistent shape." },
  { title: "Curing", text: "Fresh bricks are kept damp and left to gain strength." },
  { title: "Quality Inspection", text: "Bricks are checked by eye for shape, edges and finish." },
  { title: "Storage and Dispatch", text: "Cured bricks are stacked, counted and loaded for delivery." },
] as const;

export const reasons = [
  { icon: "layers", title: "Consistent Quality", text: "Uniform bricks batch after batch, so your walls go up straight." },
  { icon: "truck", title: "Reliable Supply", text: "Planned production and dispatch so your site is not left waiting." },
  { icon: "handshake", title: "Professional Service", text: "Clear answers on availability, quantities and delivery." },
  { icon: "hardhat", title: "Construction-focused Products", text: "Made for walls that people live and work behind." },
  { icon: "pin", title: "Local Accessibility", text: "Based at Bahadajhola, Niladripur, close to Nayagarh sites." },
  { icon: "boxes", title: "Bulk Enquiry Support", text: "Builders, contractors and dealers can ask for volume quotes." },
] as const;

export const applications = [
  { title: "Residential Buildings", image: "/images/building.webp", alt: "Two-storey house under construction with brick walls", text: "Homes and apartment blocks." },
  { title: "Boundary Walls", image: "/images/wall.webp", alt: "Brick boundary wall of an institutional building", text: "Compound and enclosure walls." },
  { title: "Commercial Construction", image: "/images/yard-pallets-wide.webp", alt: "Pallets of stacked bricks in the open yard beside the production shed", text: "Shops, offices and showrooms." },
  { title: "Institutional Buildings", image: "/images/wall.webp", alt: "Institutional building with brick walls", text: "Schools and public buildings." },
  { title: "Infrastructure Projects", image: "/images/pallet-mhfb.webp", alt: "Pallet of stacked bricks marked MHFB", text: "Site walls and support structures." },
] as const;

export const gallery = [
  { src: "/images/yard-pallets-wide.webp", alt: "Wide view of the brick yard with pallets of stacked bricks and the production shed", label: "Brick yard" },
  { src: "/images/shed-machine.webp", alt: "Brick-making machine, wheelbarrows and mixer inside the covered shed", label: "Production shed" },
  { src: "/images/mixing-machine.webp", alt: "Mixing pan and brick-making machine under the steel shed", label: "Mixing and moulding" },
  { src: "/images/brick-closeup.webp", alt: "Close-up of a stacked brick embossed with MHFB", label: "MHFB bricks" },
  { src: "/images/pallet-mhfb.webp", alt: "Pallet of stacked bricks, each embossed MHFB, with trees behind", label: "Stacked pallets" },
  { src: "/images/yard-pallets.webp", alt: "Rows of brick pallets in the yard", label: "Stock yard" },
] as const;

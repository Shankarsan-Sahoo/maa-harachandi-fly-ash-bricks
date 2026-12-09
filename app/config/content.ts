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
  { title: "Residential Buildings", image: "/images/building.jpg", alt: "Two-storey house under construction with brick walls", text: "Homes and apartment blocks." },
  { title: "Boundary Walls", image: "/images/wall.jpg", alt: "Brick boundary wall of an institutional building", text: "Compound and enclosure walls." },
  { title: "Commercial Construction", image: "/images/hero.jpg", alt: "Rows of stacked fly ash bricks in a yard", text: "Shops, offices and showrooms." },
  { title: "Institutional Buildings", image: "/images/wall.jpg", alt: "Institutional building with brick walls", text: "Schools and public buildings." },
  { title: "Infrastructure Projects", image: "/images/dispatch.jpg", alt: "Bricks being loaded for a project site", text: "Site walls and support structures." },
] as const;

export const gallery = [
  { src: "/images/hero.jpg", alt: "Rows of stacked fly ash bricks in a brick yard at golden hour", label: "Brick yard" },
  { src: "/images/machine.jpg", alt: "Brick moulding machine inside a production shed", label: "Moulding" },
  { src: "/images/stack.jpg", alt: "Close-up of stacked grey fly ash bricks", label: "Finished bricks" },
  { src: "/images/mixing.jpg", alt: "Raw material heaps and a pan mixer", label: "Raw materials" },
  { src: "/images/curing.jpg", alt: "Fresh bricks curing in rows", label: "Curing" },
  { src: "/images/dispatch.jpg", alt: "Truck being loaded with bricks", label: "Dispatch" },
  { src: "/images/building.jpg", alt: "House under construction with brick walls", label: "On site" },
  { src: "/images/wall.jpg", alt: "Boundary wall built with fly ash bricks", label: "Walls" },
] as const;

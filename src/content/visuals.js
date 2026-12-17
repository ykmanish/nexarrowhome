/**
 * Photography the board design uses outside the playbooks and articles:
 * the hero, the service cards and the small orbiting circles. All are free
 * licence stock already used elsewhere on the site (credited on those pages),
 * hotlinked from Unsplash and Pexels like the rest.
 */

const u = (id, w = 1600) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const heroPhoto = {
  src: u("photo-1629904853893-c2c8981a1dc5", 2000),
  alt: "Engineers working at monitors in a bright studio",
};

/** One photograph per service line, keyed by service slug. */
export const servicePhotos = {
  "software-development": { src: u("photo-1551434678-e076c223a692"), alt: "A team working together at laptops" },
  "saas-platforms": { src: u("photo-1522071820081-009f0129c71c"), alt: "Colleagues planning a product around a laptop" },
  "cloud-infrastructure": { src: u("photo-1558494949-ef010cbdcc31"), alt: "Rows of servers in a data centre" },
  "ai-solutions": { src: u("photo-1677506050775-18ac86b9c2c0"), alt: "A team mapping a workflow on a whiteboard with sticky notes" },
};

/** Small round photographs that drift around the home statement. */
export const orbitPhotos = [
  { src: u("photo-1494412519320-aa613dfb7738", 400), alt: "" },
  { src: u("photo-1762427354051-a9bdb181ae3b", 400), alt: "" },
  { src: "https://images.pexels.com/photos/4269274/pexels-photo-4269274.jpeg?auto=compress&cs=tinysrgb&w=400", alt: "" },
  { src: u("photo-1623479322729-28b25c16b011", 400), alt: "" },
];

/** Fills for the image words in the home word row. */
export const wordPhotos = {
  build: u("photo-1783115259399-3a5a3e0e4592", 1200),
  systems: u("photo-1558494949-ef010cbdcc31", 1200),
};

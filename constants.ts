
export const NAV_LINKS = [
  { name: 'Services', href: '#services' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
  { name: 'Company', href: '#company' },
];

export const HERO_SLIDES = [
  "https://i.ibb.co.com/pvtfmMZB/02cd8a-19c6dcd56a0c4bb2b2ce4aae12e0da24-mv2.avif",
  "https://i.ibb.co.com/N6Ny8GhF/02cd8a-5f8a813ef097432c85763eb29552a463-mv2-d-5959-3352-s-4-2.avif",
  "https://i.ibb.co.com/20m5kCbs/02cd8a-217f112f39be46ecaf33ae6e0a43eead-mv2-d-7357-4138-s-4-2.avif"
];

export const ACTIVE_IMAGES = {
   hero: HERO_SLIDES[0], // Fallback
   logo_raw: "https://i.ibb.co.com/gFhWg4YH/sustainabylt-green-transparent.avif",
   badge_raw: "https://i.ibb.co.com/hxvJm5pZ/Integrated-45001-14001-2015-9001-2015-COL.avif",
   advice_raw: "https://i.ibb.co.com/b59Zd1DK/DSC6880-low-JPG.avif",
   design_raw: "https://i.ibb.co.com/jZVB52Xr/DSC-2235-Edit.avif",
   construct_raw: "https://i.ibb.co.com/N6Ny8GhF/02cd8a-5f8a813ef097432c85763eb29552a463-mv2-d-5959-3352-s-4-2.avif",
   projects: Array.from({ length: 16 }).map((_, i) => ({
    id: i,
    src: `https://picsum.photos/seed/${i + 150}/800/800`, 
    title: `Commercial Project ${i + 1}`
  }))
};

export const siteConfig = {
  name: 'Ishan A. Ghosh',
  // The homepage name is set on two lines.
  nameLines: ['Ishan A.', 'Ghosh'],
  disciplines: ['Economics', 'Data Science', 'Oboe'],
  description:
    'Ishan A. Ghosh — Princeton University undergraduate studying economics, statistics and machine learning, and oboe performance.',
}

export type SocialLink = {
  label: string
  href: string
  external?: boolean
}

export const socialLinks: SocialLink[] = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ishan-a-ghosh/', external: true },
  { label: 'GitHub', href: 'https://github.com/ishan-a-ghosh', external: true },
]

export const navItems: { label: string; href: string; folio: string; hidden?: boolean }[] = [
  { label: 'About Me', href: '/', folio: '01' },
  { label: 'Projects', href: '/projects', folio: '02' },
  { label: 'Music', href: '/music', folio: '03' },
  { label: 'Miscellany', href: '/miscellany', folio: '04', hidden: true },
]

export const biography = {
  lead: 'I’m an economics major in Princeton University’s Class of 2028, pursuing a minor in statistics and machine learning.',
  paragraphs: [
    'I’ve worked in growth and business development at startups and nonprofits alike, and have authored strategic policy recommendations for leading think tanks across North America, Europe, and Asia. Through my coursework and independent projects, I’ve also trained regression and classification models for applications ranging from subway ridership forecasting to satellite image classification.',
    "Outside of academics, I’ve played the oboe since 2019. When I'm not in rehearsal, you can find me watching *Jet Lag: The Game* or finding new albums to listen to.",
  ],
}

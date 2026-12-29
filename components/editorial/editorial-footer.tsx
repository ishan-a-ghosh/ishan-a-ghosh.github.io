import { siteConfig, socialLinks } from '@/lib/data/site'
import { ArrowLink } from './arrow-link'
import { BackToTop } from './back-to-top'

export function EditorialFooter() {
  return (
    <footer className="relative bg-forest px-[3vw] pb-7 pt-9 text-ivory md:pb-9 md:pt-10">
      <div className="h-px w-full bg-ivory" aria-hidden="true" />
      <div className="flex flex-col gap-4 pt-5 md:flex-row md:items-center md:justify-between">
        <p className="font-serif text-[18px] italic md:text-[20px]">
          {'© '}
          {new Date().getFullYear()} {siteConfig.name}
        </p>
        <div className="flex items-center justify-between gap-3 sm:gap-[3vw]">
          <ul className="flex flex-wrap gap-x-5 gap-y-3 md:gap-x-[2.6vw]">
            {socialLinks.map((link) => (
              <li key={link.label}>
                <ArrowLink {...link} className="text-[18px] lg:text-[21px]" />
              </li>
            ))}
          </ul>
          <BackToTop />
        </div>
      </div>
    </footer>
  )
}

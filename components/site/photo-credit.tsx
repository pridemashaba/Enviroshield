import type { PhotoCredit as PhotoCreditData } from "@/lib/site-content"

/** Small credit shown over the corner of a photo whose licence requires attribution. */
export function PhotoCredit({ credit }: { credit: PhotoCreditData }) {
  return (
    <p className="absolute bottom-0 right-0 max-w-full rounded-tl bg-black/70 px-2 py-1 text-xs leading-snug text-white">
      Photo:{" "}
      <a href={credit.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:no-underline">
        {credit.author}
      </a>
      ,{" "}
      <a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer license" className="underline underline-offset-2 hover:no-underline">
        {credit.license}
      </a>
    </p>
  )
}

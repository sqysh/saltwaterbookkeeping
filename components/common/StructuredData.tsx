import { localBusinessJsonLd, websiteJsonLd } from '@/lib/schema/localBusiness.jsonld'

const StructuredData = () => (
  <>
    <script type="application/ld+json" dangerouslySetInnerHTML={localBusinessJsonLd} />
    <script type="application/ld+json" dangerouslySetInnerHTML={websiteJsonLd} />
  </>
)

export default StructuredData

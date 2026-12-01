import { getModelBySlug, getModelsForStaticGeneration, getBrandBySlug, getSubBrandBySlug } from "@/lib/db"
import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, ChevronRight } from "lucide-react"
import Image from "next/image"
import ModelPageClient from "./model-page-client"

interface ModelPageProps {
  params: {
    brandSlug: string
    subBrandSlug: string
    modelSlug: string
  }
}

// ISR Configuration
export const revalidate = 10 // Revalidate every 10 seconds
export const dynamic = 'force-static'

// Generate static params for all models
export async function generateStaticParams() {
  try {
    const modelParams = await getModelsForStaticGeneration()
    
    return modelParams.map(param => ({
      brandSlug: param.brandSlug,
      subBrandSlug: param.subBrandSlug,
      modelSlug: param.modelSlug,
    }))
  } catch (error) {
    console.error('Error generating static params for models:', error)
    return []
  }
}

// Generate metadata for SEO
export async function generateMetadata({ params }: ModelPageProps) {
  try {
    const modelData = await getModelBySlug(params.modelSlug)
    
    if (!modelData) {
      return {
        title: 'Model Not Found',
      }
    }

    // Type assertion for populated model data
    const model = modelData as any

    // Extract populated data
    const subBrand = typeof model.subBrandId === 'object' ? model.subBrandId : null
    const brand = subBrand && typeof subBrand.brandId === 'object' ? subBrand.brandId : null

    const brandName = brand?.name || 'Unknown Brand'
    const subBrandName = subBrand?.name || 'Unknown Category'

    return {
      title: `${model.name} - ${brandName} ${subBrandName} | Tint & Orange`,
      description: model.description || `Explore the ${model.name} from ${brandName}'s ${subBrandName} collection. View detailed specifications and images.`,
      openGraph: {
        title: `${model.name} - ${brandName} ${subBrandName}`,
        description: model.description || `${model.name} from ${brandName}`,
        images: model.images && model.images.length > 0 ? [{ url: model.images[0], alt: `${model.name} image` }] : [],
      },
    }
  } catch (error) {
    console.error('Error generating metadata for model:', error)
    return {
      title: 'Model',
    }
  }
}

export default async function ModelPage({ params }: ModelPageProps) {
  try {
    const modelData = await getModelBySlug(params.modelSlug)
    
    if (!modelData) {
      return notFound()
    }

    // Type assertion for populated model data
    const model = modelData as any

    console.log("Model data from DB:", {
      name: model.name,
      dealerPricing: model.dealerPricing,
      distributorPricing: model.distributorPricing
    })

    // Get sub-brand and brand data for breadcrumbs (fallback if populated data isn't available)
    const subBrand = typeof model.subBrandId === 'object' ? model.subBrandId : await getSubBrandBySlug(params.subBrandSlug)
    const brand = subBrand && typeof subBrand.brandId === 'object' ? subBrand.brandId : await getBrandBySlug(params.brandSlug)
    
    if (!subBrand || !brand) {
      return notFound()
    }

    return (
      <div className="min-h-screen bg-gray-50 dark:bg-background">
        {/* Header */}
        <header className="bg-white dark:bg-card shadow-sm border-b border-gray-200 dark:border-border">
          <div className="max-w-7xl mx-auto px-4 lg:px-8 py-3 sm:py-0 sm:h-16 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
            {/* Brand */}
            <Link href="/" className="flex items-center gap-2 flex-shrink-0 min-h-0 min-w-0 text-orange-600 dark:text-orange-500 hover:text-orange-700 dark:hover:text-orange-400">
              <Image src="/logo.svg" alt="" width={32} height={31} className="h-7 w-7 sm:h-8 sm:w-8" priority />
              <span className="text-lg sm:text-xl font-bold leading-none">Tint &amp; Orange</span>
            </Link>

            {/* Breadcrumb. On mobile the current model is omitted (it is the page title right below). */}
            <nav
              aria-label="Breadcrumb"
              className="flex flex-nowrap items-center gap-1.5 sm:gap-2 min-w-0 overflow-x-auto whitespace-nowrap text-sm sm:text-base leading-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              <Link href={`/brand/${params.brandSlug}`} title={brand.name} className="flex flex-shrink-0 items-center min-h-0 min-w-0 text-gray-600 dark:text-muted-foreground hover:text-gray-900 dark:hover:text-foreground font-medium">
                {brand.logo ? (
                  // Light mode shows the logo; dark mode shows the name, because most logo files
                  // are made for light backgrounds.
                  <>
                    <span className="flex h-8 items-center dark:hidden">
                      <Image src={brand.logo} alt={brand.name} width={72} height={32} className="h-7 w-auto max-w-[72px] object-contain" />
                    </span>
                    <span className="hidden py-1 dark:inline">{brand.name}</span>
                  </>
                ) : (
                  <span className="py-1">{brand.name}</span>
                )}
              </Link>
              <ChevronRight className="block h-4 w-4 flex-shrink-0 text-gray-400 dark:text-muted-foreground" aria-hidden="true" />
              <Link href={`/brand/${params.brandSlug}/sub-brand/${params.subBrandSlug}`} className="flex-shrink-0 min-h-0 min-w-0 py-1 text-gray-600 dark:text-muted-foreground hover:text-gray-900 dark:hover:text-foreground font-medium">
                {subBrand.name}
              </Link>
              <ChevronRight className="hidden sm:block h-4 w-4 flex-shrink-0 text-gray-400 dark:text-muted-foreground" aria-hidden="true" />
              <span className="hidden sm:block flex-shrink-0 text-gray-900 dark:text-foreground font-medium">{model.name}</span>
            </nav>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-4xl mx-auto px-2 sm:px-4 lg:px-8 py-4 sm:py-8">
          <div className="bg-white dark:bg-card rounded-lg shadow-sm border border-gray-200 dark:border-border p-4 sm:p-8">
            <ModelPageClient
              model={{
                name: model.name,
                description: model.description,
                images: model.images,
                dealerPricing: model.dealerPricing,
                distributorPricing: model.distributorPricing,
                interiorImages: model.interiorImages ?? [],
                interiorDealerPricing: model.interiorDealerPricing ?? undefined,
                // Dealer catalog: interior distributor price is intentionally NOT sent to the client
              }}
            />
          </div>
        </main>
      </div>
    )
  } catch (error) {
    console.error('Error loading model page:', error)
    return notFound()
  }
}

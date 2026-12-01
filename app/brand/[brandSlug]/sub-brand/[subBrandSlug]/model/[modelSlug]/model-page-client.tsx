"use client";

import { useState } from "react";
import Image from "next/image";
import ImageGallery from "@/components/image-gallery";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { MonitorSmartphone } from "lucide-react";

// Dealer catalog: only dealer prices are shown.
// (The interior distributor price is also never sent to this app's client — see page.tsx.)
const SHOW_DISTRIBUTOR_PRICING = false;

interface ModelPageClientProps {
	model: {
		name: string;
		description?: string;
		images?: string[];
		dealerPricing?: number;
		distributorPricing?: number;
		interiorImages?: string[];
		interiorDealerPricing?: number;
		interiorDistributorPricing?: number;
	};
}

// Tab keys and data fields keep their original names. What users see:
//   "exterior" -> "Interior Pre-Cut"  (images, dealerPricing, distributorPricing)
//   "interior" -> "Screen Guard"      (interiorImages, interiorDealerPricing, interiorDistributorPricing)
type PpfType = "exterior" | "interior";

// Steering wheel icon (same 24px stroke style as lucide) — reads as "inside the car".
function SteeringWheelIcon({ className }: { className?: string }) {
	return (
		<svg
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth={2}
			strokeLinecap="round"
			strokeLinejoin="round"
			className={className}
			aria-hidden="true"
		>
			<circle cx="12" cy="12" r="9.5" />
			<circle cx="12" cy="12" r="2.25" />
			<path d="M2.7 10.5 9.8 11.8M21.3 10.5 14.2 11.8M12 14.25V21.5" />
		</svg>
	);
}

// Underline-style tabs with light and dark colours.
// Overflow-proof on any phone width: equal columns that may shrink (min-w-0), icon stacked
// above the label on mobile (side by side from `sm`), and labels allowed to wrap.
// min-h-0/min-w-0 also override the global 44px min button size on mobile.
const TAB_TRIGGER_CLASS =
	"h-auto min-h-0 min-w-0 flex-col sm:flex-row gap-1 sm:gap-2 whitespace-normal rounded-none border-b-4 border-transparent bg-transparent px-1 py-3 sm:py-4 text-center text-sm sm:text-base font-semibold leading-tight text-gray-500 shadow-none transition-colors hover:bg-gray-50 hover:text-gray-800 data-[state=active]:border-orange-600 data-[state=active]:bg-orange-50 data-[state=active]:text-orange-700 data-[state=active]:shadow-none dark:text-muted-foreground dark:hover:bg-muted dark:hover:text-foreground dark:data-[state=active]:bg-orange-950/40 dark:data-[state=active]:text-orange-400";

interface PpfSectionProps {
	title: string;
	modelName: string;
	images: string[];
	dealerPricing?: number;
	distributorPricing?: number;
	onImageClick: (index: number) => void;
}

const formatPrice = (value?: number) =>
	value ? `₹${value.toLocaleString("en-IN")}` : "N/A";

function PpfSection({
	title,
	modelName,
	images,
	dealerPricing,
	distributorPricing,
	onImageClick,
}: PpfSectionProps) {
	return (
		<>
			{/* Pricing Section */}
			<div className="flex flex-col sm:flex-row gap-4 sm:gap-6 mb-6 sm:mb-8 sm:px-4 justify-center items-center">
				<div className="bg-white dark:bg-card border-2 border-green-200 dark:border-green-900 rounded-lg p-4 sm:p-6 shadow-sm w-full min-w-0 max-w-[320px] sm:flex-1">
					<div className="text-center">
						<p className="text-sm sm:text-base text-gray-600 dark:text-muted-foreground mb-2">
							Dealer Pricing
						</p>
						<p className="text-2xl sm:text-3xl font-bold text-green-700 dark:text-green-400">
							{formatPrice(dealerPricing)}
						</p>
					</div>
				</div>

				{SHOW_DISTRIBUTOR_PRICING && (
					<div className="bg-white dark:bg-card border-2 border-blue-200 dark:border-blue-900 rounded-lg p-4 sm:p-6 shadow-sm w-full min-w-0 max-w-[320px] sm:flex-1">
						<div className="text-center">
							<p className="text-sm sm:text-base text-gray-600 dark:text-muted-foreground mb-2">
								Distributor Pricing
							</p>
							<p className="text-2xl sm:text-3xl font-bold text-blue-700 dark:text-blue-400">
								{formatPrice(distributorPricing)}
							</p>
						</div>
					</div>
				)}
			</div>

			{/* Images Grid */}
			{images.length > 0 ? (
				<div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-6">
					{images.map((image: string, index: number) => (
						<div
							key={index}
							className="aspect-video bg-gray-100 dark:bg-muted rounded-lg overflow-hidden cursor-pointer hover:opacity-90 transition-opacity group relative touch-manipulation"
							onClick={() => onImageClick(index)}
						>
							<Image
								src={image || "/placeholder.svg"}
								alt={`${modelName} - ${title} - Image ${index + 1}`}
								width={600}
								height={400}
								className="w-full h-full object-cover transition-transform group-hover:scale-105"
								priority={index < 2}
							/>
							{/* Overlay hint */}
							<div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-200 flex items-center justify-center">
								<div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-white bg-opacity-90 rounded-full p-2">
									<svg
										className="w-5 h-5 sm:w-6 sm:h-6 text-gray-800"
										fill="none"
										stroke="currentColor"
										viewBox="0 0 24 24"
									>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth={2}
											d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
										/>
									</svg>
								</div>
							</div>
						</div>
					))}
				</div>
			) : (
				<div className="text-center py-12">
					<div className="w-24 h-24 bg-gray-200 dark:bg-muted rounded-lg mx-auto mb-4 flex items-center justify-center">
						<span className="text-gray-400 dark:text-muted-foreground">No Images</span>
					</div>
					<p className="text-gray-500 dark:text-muted-foreground">
						No {title.toLowerCase()} images available for this model.
					</p>
				</div>
			)}
		</>
	);
}

export default function ModelPageClient({ model }: ModelPageClientProps) {
	const [galleryOpen, setGalleryOpen] = useState(false);
	const [selectedImageIndex, setSelectedImageIndex] = useState(0);
	const [activeTab, setActiveTab] = useState<PpfType>("exterior");

	const exteriorImages = model.images ?? [];
	const interiorImages = model.interiorImages ?? [];

	const galleryImages = activeTab === "interior" ? interiorImages : exteriorImages;

	const handleImageClick = (index: number) => {
		setSelectedImageIndex(index);
		setGalleryOpen(true);
	};

	return (
		<>
			<h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-foreground mb-4 sm:mb-6 text-center px-4">
				{model.name}
			</h1>

			{model.description && (
				<p className="text-gray-600 dark:text-muted-foreground mb-4 sm:mb-6 text-center text-sm sm:text-base px-4">
					{model.description}
				</p>
			)}

			<Tabs
				value={activeTab}
				onValueChange={(v) => setActiveTab(v as PpfType)}
			>
				<TabsList className="grid w-full grid-cols-2 items-stretch mb-6 sm:mb-8 h-auto rounded-none bg-transparent p-0 border-b border-gray-200 dark:border-border">
					<TabsTrigger value="exterior" className={TAB_TRIGGER_CLASS}>
						<SteeringWheelIcon className="h-5 w-5 sm:h-6 sm:w-6 flex-shrink-0" />
						<span className="min-w-0 max-w-full break-words">Interior Pre-Cut</span>
					</TabsTrigger>
					<TabsTrigger value="interior" className={TAB_TRIGGER_CLASS}>
						<MonitorSmartphone className="h-5 w-5 sm:h-6 sm:w-6 flex-shrink-0" aria-hidden="true" />
						<span className="min-w-0 max-w-full break-words">Screen Guard</span>
					</TabsTrigger>
				</TabsList>

				<TabsContent value="exterior">
					<PpfSection
						title="Interior Pre-Cut"
						modelName={model.name}
						images={exteriorImages}
						dealerPricing={model.dealerPricing}
						distributorPricing={model.distributorPricing}
						onImageClick={handleImageClick}
					/>
				</TabsContent>

				<TabsContent value="interior">
					<PpfSection
						title="Screen Guard"
						modelName={model.name}
						images={interiorImages}
						dealerPricing={model.interiorDealerPricing}
						distributorPricing={model.interiorDistributorPricing}
						onImageClick={handleImageClick}
					/>
				</TabsContent>
			</Tabs>

			{/* Image Gallery Modal */}
			{galleryImages.length > 0 && (
				<ImageGallery
					key={activeTab}
					images={galleryImages}
					initialIndex={selectedImageIndex}
					isOpen={galleryOpen}
					onClose={() => setGalleryOpen(false)}
					modelName={`${model.name} (${activeTab === "interior" ? "Screen Guard" : "Interior Pre-Cut"})`}
				/>
			)}
		</>
	);
}

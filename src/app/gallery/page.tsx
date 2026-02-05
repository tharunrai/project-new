import ImageSlider from "@/components/common/gallery"
export default function Gallery() {
  return (
    <div className="min-h-screen bg-white py-24">
      <div className="max-w-[1252px] mx-auto px-8">
        <h1 className="text-center text-[60px] font-['Outfit'] font-bold text-[#0a54a5] mb-16 uppercase">
          GALLERY
        </h1>
        <p className="text-center text-[25px] font-['Outfit'] text-gray-600">
          A visual journey through our memories
        </p>
        {/* Gallery content will be added here */}
        <ImageSlider/>
      </div>
    </div>
  );
}

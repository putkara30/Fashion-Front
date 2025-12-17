import { Layout } from "@/components/layout";
import generatedImage from '@assets/generated_images/minimalist_fashion_store_hero_banner.png';

export default function AboutPage() {
  return (
    <Layout>
      {/* Hero */}
      <div className="relative h-[60vh] w-full bg-secondary overflow-hidden">
        <img 
          src={generatedImage} 
          alt="Lumière Studio" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
          <h1 className="text-4xl md:text-6xl font-serif text-white tracking-wide">Our Story</h1>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-20 max-w-3xl text-center space-y-8">
        <p className="text-xl md:text-2xl font-serif italic text-muted-foreground">
          "Simplicity is the ultimate sophistication."
        </p>
        
        <div className="h-px w-24 bg-border mx-auto my-8"></div>

        <p className="text-lg leading-relaxed text-muted-foreground">
          Founded in 2024, LUMIÈRE was born from a desire to slow down the fast fashion cycle. 
          We believe in curated collections, timeless silhouettes, and high-quality materials that 
          stand the test of time.
        </p>

        <p className="text-lg leading-relaxed text-muted-foreground">
          Every piece in our collection is thoughtfully selected to fit seamlessly into the modern 
          wardrobe. We prioritize natural fabrics, ethical production, and designs that transcend 
          seasonal trends.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-12">
          <div className="space-y-4">
            <div className="w-12 h-12 bg-secondary rounded-full mx-auto flex items-center justify-center font-serif text-xl">1</div>
            <h3 className="font-medium">Quality First</h3>
            <p className="text-sm text-muted-foreground">Premium materials that last.</p>
          </div>
          <div className="space-y-4">
            <div className="w-12 h-12 bg-secondary rounded-full mx-auto flex items-center justify-center font-serif text-xl">2</div>
            <h3 className="font-medium">Timeless Style</h3>
            <p className="text-sm text-muted-foreground">Designs beyond trends.</p>
          </div>
          <div className="space-y-4">
            <div className="w-12 h-12 bg-secondary rounded-full mx-auto flex items-center justify-center font-serif text-xl">3</div>
            <h3 className="font-medium">Ethical</h3>
            <p className="text-sm text-muted-foreground">Responsible sourcing.</p>
          </div>
        </div>
      </div>
    </Layout>
  );
}

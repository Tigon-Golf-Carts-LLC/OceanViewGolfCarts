import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import VehicleCard from "@/components/VehicleCard";
import VehicleFilters from "@/components/VehicleFilters";
import { Skeleton } from "@/components/ui/skeleton";
import { getRandomBackgroundImage, createBackgroundStyle } from "@/utils/backgroundImages";
import { Vehicle } from "@shared/schema";
import SchemaMarkup, { 
  generateBreadcrumbSchema,
  generateOfferCatalogSchema
} from "@/components/SchemaMarkup";
import SEOHead from "@/components/SEOHead";


export default function InventoryPage() {
  const [selectedBrand, setSelectedBrand] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const backgroundImage = getRandomBackgroundImage('inventory');

  const { data: vehicles, isLoading, error } = useQuery<Vehicle[]>({
    queryKey: ["/api/vehicles", selectedBrand, selectedCategory],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (selectedBrand) params.append("brand", selectedBrand);
      if (selectedCategory) params.append("category", selectedCategory);
      
      const response = await fetch(`/api/vehicles?${params}`);
      if (!response.ok) {
        throw new Error("Failed to fetch vehicles");
      }
      return response.json();
    },
  });

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-red-600 mb-4">Error Loading Vehicles</h1>
          <p className="text-gray-600">
            Unable to load vehicle inventory. Please try again later.
          </p>
        </div>
      </div>
    );
  }

  const breadcrumbItems = [
    { name: "Home", url: "https://oceanviewgolfcarts.com" },
    { name: "Inventory", url: "https://oceanviewgolfcarts.com/inventory" }
  ];

  return (
    <div className="min-h-screen">
      {/* SEO Head */}
      <SEOHead 
        autoGenerate={true}
        h1Text="Golf Cart Inventory"
        customBenefit="Browse our extensive collection of premium electric golf carts from DENAGO and EVOLUTION with expert service and competitive pricing"
        heroImage={backgroundImage}
        backgroundStyle={createBackgroundStyle(backgroundImage)}
        canonicalUrl="https://oceanviewgolfcarts.com/inventory"
      />
      
      {/* Schema Markup */}
      <SchemaMarkup schema={generateBreadcrumbSchema(breadcrumbItems)} />
      {vehicles && <SchemaMarkup schema={generateOfferCatalogSchema(vehicles)} />}
      {/* Hero Section */}
      <section className="relative py-20 px-4 text-white" style={createBackgroundStyle(backgroundImage)}>
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6">
            Golf Cart Inventory
          </h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Browse our extensive collection of premium electric golf carts from DENAGO and EVOLUTION. 
            Serving Ocean View and Cape May County with quality vehicles and professional service.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 md:mb-0">Available Vehicles</h2>
        
        <VehicleFilters
          selectedBrand={selectedBrand}
          selectedCategory={selectedCategory}
          onBrandChange={setSelectedBrand}
          onCategoryChange={setSelectedCategory}
        />
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-white rounded-xl shadow-lg overflow-hidden">
              <Skeleton className="w-full h-48" />
              <div className="p-6 space-y-3">
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-10 w-full" />
              </div>
            </div>
          ))}
        </div>
      ) : vehicles && vehicles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {vehicles.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <h2 className="text-2xl font-semibold text-gray-600 mb-4">No Vehicles Found</h2>
          <p className="text-gray-500">
            No vehicles match your current filter criteria. Try adjusting your filters or browse all vehicles.
          </p>
        </div>
      )}
      </div>

      {/* Can't Find What You're Looking For Section */}
      <section className="bg-blue-600 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Can't Find What You're Looking For?</h2>
          <p className="text-xl mb-8">
            Our team can help you find the perfect golf cart or place a custom order.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="w-full sm:w-auto">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 w-full sm:w-auto">
                Contact Our Team
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 w-full sm:w-auto">
              Call (732) 908-7166
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

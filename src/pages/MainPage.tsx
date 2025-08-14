import React from 'react';
import Navbar from '@/components/Navbar';
import Carousel from '@/components/Carousel';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

const MainPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Carousel />
        
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-6">
            Produk Pilihan
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default MainPage;
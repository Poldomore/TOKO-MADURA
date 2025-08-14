import React from 'react';
import { Star } from 'lucide-react';
import { Product } from '@/data/products';
import { useNavigate } from 'react-router-dom';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const navigate = useNavigate();

  const formatPrice = (price: number) => {
    if (price === 0) return 'GRATIS';
    return `Rp ${price.toLocaleString('id-ID')}`;
  };

  const handleClick = () => {
    navigate(`/product/${product.id}`);
  };

  return (
    <div 
      onClick={handleClick}
      className="bg-card rounded-lg shadow-card hover:shadow-hover cursor-pointer transition-all duration-300 transform hover:-translate-y-1 border border-border overflow-hidden"
    >
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover"
        />
        {product.price === 0 && (
          <span className="absolute top-2 left-2 bg-success text-success-foreground px-2 py-1 rounded text-xs font-semibold">
            GRATIS
          </span>
        )}
      </div>
      
      <div className="p-4">
        <h3 className="font-medium text-card-foreground mb-2 line-clamp-2 h-12">
          {product.name}
        </h3>
        
        <div className="flex items-center mb-2">
          <Star className="h-4 w-4 fill-warning text-warning mr-1" />
          <span className="text-sm text-muted-foreground mr-2">
            {product.rating}
          </span>
          <span className="text-sm text-muted-foreground">
            Terjual {product.sold}
          </span>
        </div>
        
        <div className="font-bold text-lg text-primary">
          {formatPrice(product.price)}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
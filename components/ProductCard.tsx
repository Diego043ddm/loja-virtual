import React from 'react';
import { Product } from '../types';
import { WHATSAPP_NUMBER } from '../constants';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const isAffiliate = !!product.affiliateLink;

  const handleBuyNow = () => {
    if (isAffiliate && product.affiliateLink) {
      window.open(product.affiliateLink, '_blank');
    } else {
      const message = `Olá! Tenho interesse no produto: *${product.name}* (R$ ${product.price.toFixed(2)}). Poderia me dar mais informações?`;
      const encodedMessage = encodeURIComponent(message);
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, '_blank');
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col h-full relative border border-transparent hover:border-gray-100">
      {isAffiliate && (
        <div className="absolute top-2 left-2 z-10 bg-orange-500 text-white text-[10px] uppercase font-bold px-2 py-1 rounded shadow-sm">
          {product.vendor || 'Parceiro'}
        </div>
      )}
      
      <div className="relative h-48 overflow-hidden group">
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-semibold text-gray-700 shadow-sm">
          {product.category}
        </div>
      </div>
      
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-bold text-gray-800 mb-1 leading-tight">{product.name}</h3>
        <p className="text-gray-500 text-sm mb-4 flex-grow line-clamp-3">{product.description}</p>
        
        <div className="mt-auto">
          <div className="flex items-end justify-between mb-4">
             <span className="text-2xl font-bold text-emerald-600">
              R$ {product.price.toFixed(2).replace('.', ',')}
            </span>
          </div>

          <div className={`grid ${isAffiliate ? 'grid-cols-1' : 'grid-cols-2'} gap-2`}>
            {!isAffiliate && (
              <button 
                onClick={() => onAddToCart(product)}
                className="px-4 py-2 border border-emerald-600 text-emerald-600 font-medium rounded-lg hover:bg-emerald-50 transition-colors text-sm"
              >
                + Carrinho
              </button>
            )}
            
            <button 
              onClick={handleBuyNow}
              className={`px-4 py-2 font-medium rounded-lg transition-colors flex items-center justify-center gap-2 text-sm shadow-sm ${
                isAffiliate 
                  ? 'bg-orange-600 text-white hover:bg-orange-700' 
                  : 'bg-emerald-600 text-white hover:bg-emerald-700'
              }`}
            >
              {isAffiliate ? (
                <>
                   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                  </svg>
                  Comprar no {product.vendor || 'Site'}
                </>
              ) : (
                <>
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.04 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 15 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67Z" />
                  </svg>
                  Comprar
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
import React, { useState } from 'react';
import { Product } from '../types';

interface ProductImporterProps {
  onImport: (product: Product) => void;
  isOpen: boolean;
  onClose: () => void;
}

export const ProductImporter: React.FC<ProductImporterProps> = ({ onImport, isOpen, onClose }) => {
  const [url, setUrl] = useState('');
  const [affiliateLink, setAffiliateLink] = useState('');
  const [price, setPrice] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Simula a extração de dados de um site externo (ex: AliExpress)
  const handleFetch = () => {
    if (!url) return;
    setIsLoading(true);
    
    // Simulação de delay de scraping
    setTimeout(() => {
      const mockProduct: Product = {
        id: Date.now().toString(),
        name: 'Smartwatch Series 8 - Importado', // Nome simulado
        description: 'Produto importado de alta qualidade com envio internacional. Garantia de satisfação.',
        price: Number(price) || 150.00,
        imageUrl: 'https://picsum.photos/400/300?random=' + Date.now(),
        category: 'Importados',
        vendor: url.includes('aliexpress') ? 'AliExpress' : 'Shopee',
        affiliateLink: affiliateLink || url // Usa o link de afiliado ou o original
      };
      
      onImport(mockProduct);
      setIsLoading(false);
      setUrl('');
      setAffiliateLink('');
      setPrice('');
      onClose();
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg relative z-10 overflow-hidden animate-fade-in-up">
        <div className="bg-gradient-to-r from-orange-500 to-red-600 p-6 text-white">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
            </svg>
            Importador de Produtos
          </h2>
          <p className="text-orange-100 text-sm mt-1">Cole o link do fornecedor e gere seu link de afiliado.</p>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Link do Fornecedor (AliExpress/Shopee)</label>
            <input 
              type="text" 
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://pt.aliexpress.com/item/..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Seu Link de Afiliado</label>
            <input 
              type="text" 
              value={affiliateLink}
              onChange={(e) => setAffiliateLink(e.target.value)}
              placeholder="https://s.click.aliexpress.com/..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Preço de Venda (R$)</label>
            <input 
              type="number" 
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="150.00"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all"
            />
          </div>

          <div className="pt-4 flex gap-3">
            <button 
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
            >
              Cancelar
            </button>
            <button 
              onClick={handleFetch}
              disabled={isLoading || !url}
              className="flex-1 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 font-medium disabled:opacity-50 flex justify-center items-center gap-2"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Importando...
                </>
              ) : (
                'Importar Produto'
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

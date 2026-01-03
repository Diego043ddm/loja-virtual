import { Product } from './types';

// Número de telefone do WhatsApp para receber pedidos (Formato internacional sem +)
// Exemplo: 5511999999999
export const WHATSAPP_NUMBER = "5511999999999"; 

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Fones de Ouvido Premium',
    description: 'Cancelamento de ruído ativo, bateria de 30 horas e conforto excepcional.',
    price: 299.90,
    imageUrl: 'https://picsum.photos/400/300?random=1',
    category: 'Eletrônicos'
  },
  {
    id: '2',
    name: 'Smartwatch Fitness',
    description: 'Monitoramento cardíaco, GPS integrado e resistente à água.',
    price: 199.50,
    imageUrl: 'https://picsum.photos/400/300?random=2',
    category: 'Eletrônicos'
  },
  {
    id: '3',
    name: 'Mochila Urbana Impermeável',
    description: 'Design minimalista, compartimento para notebook e material durável.',
    price: 120.00,
    imageUrl: 'https://picsum.photos/400/300?random=3',
    category: 'Acessórios'
  },
  {
    id: '4',
    name: 'Kit Garrafa Térmica + Caneca',
    description: 'Mantém bebidas quentes por 12h e geladas por 24h.',
    price: 85.90,
    imageUrl: 'https://picsum.photos/400/300?random=4',
    category: 'Casa'
  },
  {
    id: '5',
    name: 'Tênis de Corrida Leve',
    description: 'Amortecimento responsivo e malha respirável para alta performance.',
    price: 249.99,
    imageUrl: 'https://picsum.photos/400/300?random=5',
    category: 'Moda'
  },
  {
    id: '6',
    name: 'Câmera Instax Retrô',
    description: 'Fotos instantâneas com estilo vintage. Acompanha filme.',
    price: 450.00,
    imageUrl: 'https://picsum.photos/400/300?random=6',
    category: 'Fotografia'
  }
];
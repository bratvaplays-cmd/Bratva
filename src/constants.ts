export interface Shop {
  id: string;
  grossSize: number;
  type: 'shop' | 'kiosk' | 'service';
  coordinates: { x: number; y: number; width: number; height: number };
  financials?: {
    soldRate: string;
    totalAmount: string;
    receivedAmount: string;
    receivableAmount: string;
  };
}

export const SHOPS: Shop[] = [
  // Left wing
  { id: 'G-SHOP-07', grossSize: 762, type: 'shop', coordinates: { x: 35, y: 210, width: 140, height: 180 } },
  { id: 'G-SHOP-01', grossSize: 762, type: 'shop', coordinates: { x: 35, y: 505, width: 140, height: 180 } },
  
  // Upper middle
  { id: 'G-SHOP-08', grossSize: 309, type: 'shop', coordinates: { x: 175, y: 305, width: 70, height: 145 } },
  { id: 'G-SHOP-09', grossSize: 305, type: 'shop', coordinates: { x: 245, y: 305, width: 70, height: 145 } },
  { id: 'G-SHOP-10', grossSize: 305, type: 'shop', coordinates: { x: 315, y: 305, width: 70, height: 145 } },
  { id: 'G-SHOP-11', grossSize: 305, type: 'shop', coordinates: { x: 385, y: 305, width: 70, height: 145 } },
  { id: 'G-SHOP-12', grossSize: 275, type: 'shop', coordinates: { x: 455, y: 320, width: 65, height: 130 } },

  // Lower middle
  { 
    id: 'G-SHOP-02', 
    grossSize: 309, 
    type: 'shop', 
    coordinates: { x: 175, y: 450, width: 70, height: 145 },
    financials: {
      soldRate: '55,000/-',
      totalAmount: '1,69,95,000',
      receivedAmount: '1,32,39,166',
      receivableAmount: '37,55,834'
    }
  },
  { id: 'G-SHOP-03', grossSize: 305, type: 'shop', coordinates: { x: 245, y: 450, width: 70, height: 145 } },
  { id: 'G-SHOP-04', grossSize: 305, type: 'shop', coordinates: { x: 315, y: 450, width: 70, height: 145 } },
  { id: 'G-SHOP-05', grossSize: 305, type: 'shop', coordinates: { x: 385, y: 450, width: 70, height: 145 } },
  { id: 'G-SHOP-06', grossSize: 274, type: 'shop', coordinates: { x: 455, y: 450, width: 65, height: 145 } },

  // Right wing upper
  { id: 'G-SHOP-18', grossSize: 257, type: 'shop', coordinates: { x: 625, y: 305, width: 65, height: 145 } },
  { id: 'G-SHOP-19', grossSize: 305, type: 'shop', coordinates: { x: 690, y: 305, width: 70, height: 145 } },
  { id: 'G-SHOP-20', grossSize: 305, type: 'shop', coordinates: { x: 760, y: 305, width: 70, height: 145 } },
  { id: 'G-SHOP-21', grossSize: 305, type: 'shop', coordinates: { x: 830, y: 305, width: 70, height: 145 } },
  { id: 'G-SHOP-22', grossSize: 429, type: 'shop', coordinates: { x: 900, y: 305, width: 65, height: 145 } },

  // Right wing lower
  { id: 'G-SHOP-13', grossSize: 298, type: 'shop', coordinates: { x: 625, y: 450, width: 65, height: 145 } },
  { id: 'G-SHOP-14', grossSize: 305, type: 'shop', coordinates: { x: 690, y: 450, width: 70, height: 145 } },
  { id: 'G-SHOP-15', grossSize: 305, type: 'shop', coordinates: { x: 760, y: 450, width: 70, height: 145 } },
  { id: 'G-SHOP-16', grossSize: 305, type: 'shop', coordinates: { x: 830, y: 450, width: 70, height: 145 } },
  { id: 'G-SHOP-17', grossSize: 429, type: 'shop', coordinates: { x: 900, y: 450, width: 65, height: 145 } },
];

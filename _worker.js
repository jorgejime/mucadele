const SHIPDAY_API_URL = 'https://api.shipday.com';
const FALLBACK_CARRIER_ID = 554212;

const ADMIN_USER = 'superadmin';
const CASHIER_USER = 'cajero';
const DEFAULT_CASHIER_PASS = 'Mucadele2026Caja';
const COOKIE_NAME = 'mucadele_session';

function isAdminUser(user) {
  if (!user) return false;
  if (typeof user === 'string') return user !== 'cajero' && user !== CASHIER_USER;
  return user.role === 'admin' || user.username === 'superadmin';
}

function isCashierUser(user) {
  if (!user) return false;
  if (typeof user === 'string') return user === 'cajero' || user === CASHIER_USER;
  return user.role === 'cajero' || user.role === 'vendedor' || user.username === 'cajero';
}

const STORE_CONFIG = {
  name: 'mucadele licores',
  address: 'Calle 11 # 24-36, Comuna 3, Santa Marta, Magdalena, Colombia',
  phoneNumber: '+573015153867',
  latitude: 11.24383,
  longitude: -74.186437,
};

const DEFAULT_CATALOG = [
  {
    "id": "old-parr-750ml-127",
    "name": "OLD PARR 750ML",
    "presentation": "750 ml",
    "category": "whisky",
    "imageUrl": "/assets/products/old-parr-750ml-127.jpg",
    "price": 185000,
    "stock": 2,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 1
  },
  {
    "id": "buchana-deluxe-750-ml-43",
    "name": "BUCHANA DELUXE 750 ML",
    "presentation": "750 ml",
    "category": "whisky",
    "imageUrl": "/assets/products/buchana-deluxe-750-ml-43.jpg",
    "price": 205000,
    "stock": 4,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 2
  },
  {
    "id": "buchana-master-750-ml-45",
    "name": "BUCHANA MASTER 750 ML",
    "presentation": "750 ml",
    "category": "whisky",
    "imageUrl": "/assets/products/buchana-master-750-ml-45.jpg",
    "price": 235000,
    "stock": 3,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 3
  },
  {
    "id": "old-parr-1000ml-124",
    "name": "OLD PARR 1000ML",
    "presentation": "1000 ml · Litro",
    "category": "whisky",
    "imageUrl": "/assets/products/old-parr-1000ml-124.jpg",
    "price": 220000,
    "stock": 5,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 4
  },
  {
    "id": "buchana-deluxe-1000-ml-42",
    "name": "BUCHANA DELUXE 1000 ML",
    "presentation": "1000 ml · Litro",
    "category": "whisky",
    "imageUrl": "/assets/products/buchana-deluxe-1000-ml-42.jpg",
    "price": 245000,
    "stock": 4,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 5
  },
  {
    "id": "black-and-white-700-ml-38",
    "name": "BLACK AND WHITE 700 ML",
    "presentation": "Unidad",
    "category": "whisky",
    "imageUrl": "/assets/products/black-and-white-700-ml-38.jpg",
    "price": 65500,
    "stock": 5,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 6
  },
  {
    "id": "buchanan-pineapple-750-391",
    "name": "BUCHANAN PINEAPPLE 750",
    "presentation": "750 ml",
    "category": "whisky",
    "imageUrl": "/assets/products/buchanan-pineapple-750-391.webp",
    "price": 125000,
    "stock": 8,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 7
  },
  {
    "id": "old-parr-500ml-126",
    "name": "OLD PARR 500ML",
    "presentation": "Unidad",
    "category": "whisky",
    "imageUrl": "/assets/products/old-parr-500ml-126.jpg",
    "price": 99000,
    "stock": 2,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 8
  },
  {
    "id": "antioqueno-tapa-verde-tetrapack-litro-23",
    "name": "ANTIOQUEÑO TAPA VERDE TETRAPACK LITRO",
    "presentation": "1000 ml · Litro",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/antioqueno-tapa-verde-tetrapack-litro-23.jpg",
    "price": 65000,
    "stock": 10,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 16
  },
  {
    "id": "antioqueno-tapa-azul-750ml-20",
    "name": "ANTIOQUEÑO TAPA AZUL 750ML",
    "presentation": "750 ml",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/antioqueno-tapa-azul-750ml-20.png",
    "price": 58000,
    "stock": 23,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 17
  },
  {
    "id": "antioqueno-tapa-verde-750ml-22",
    "name": "ANTIOQUEÑO TAPA VERDE 750ML",
    "presentation": "750 ml",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/antioqueno-tapa-verde-750ml-22.jpg",
    "price": 55000,
    "stock": 20,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 18
  },
  {
    "id": "aguardiente-amarillo-750-271",
    "name": "AGUARDIENTE AMARILLO 750",
    "presentation": "750 ml",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/aguardiente-amarillo-750-271.jpg",
    "price": 60000,
    "stock": 12,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 19
  },
  {
    "id": "antioqueno-garrafa-1-75-tapa-verde-21",
    "name": "ANTIOQUEÑO GARRAFA 1.75 TAPA VERDE",
    "presentation": "Garrafa",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/antioqueno-garrafa-1-75-tapa-verde-21.jpg",
    "price": 115000,
    "stock": 8,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 20
  },
  {
    "id": "antioqueno-tapa-azul-tetrapack-litro-24",
    "name": "ANTIOQUEÑO TAPA AZUL TETRAPACK LITRO",
    "presentation": "1000 ml · Litro",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/antioqueno-tapa-azul-tetrapack-litro-24.jpg",
    "price": 68000,
    "stock": 8,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 21
  },
  {
    "id": "ron-viejo-de-caldas-750-146",
    "name": "RON VIEJO DE CALDAS 750",
    "presentation": "750 ml",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/ron-viejo-de-caldas-750-146.jpg",
    "price": 65000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 23
  },
  {
    "id": "antioqueno-375-ml-tapa-verde-19",
    "name": "ANTIOQUEÑO 375 ML TAPA VERDE",
    "presentation": "375 ml · Media",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/antioqueno-375-ml-tapa-verde-19.jpg",
    "price": 33000,
    "stock": 20,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 24
  },
  {
    "id": "antioqueno-375-ml-18",
    "name": "ANTIOQUEÑO 375 ML",
    "presentation": "375 ml · Media",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/antioqueno-375-ml-18.png",
    "price": 35000,
    "stock": 9,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 25
  },
  {
    "id": "medellin-3-anos-375-117",
    "name": "MEDELLIN 3 AÑOS 375",
    "presentation": "375 ml · Media",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/medellin-3-anos-375-117.jpg",
    "price": 30000,
    "stock": 4,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 26
  },
  {
    "id": "ron-viejo-de-caldas-375-145",
    "name": "RON VIEJO DE CALDAS 375",
    "presentation": "375 ml · Media",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/ron-viejo-de-caldas-375-145.jpg",
    "price": 36000,
    "stock": 1,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 27
  },
  {
    "id": "aguila-original-330-und-13",
    "name": "AGUILA ORIGINAL 330 UND",
    "presentation": "330 ml",
    "category": "cervezas",
    "imageUrl": "/assets/products/aguila-original-330-und-13.png",
    "price": 3000,
    "stock": 504,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 31
  },
  {
    "id": "costena-roja-330-und-335",
    "name": "COSTEÑA ROJA 330 UND",
    "presentation": "330 ml",
    "category": "cervezas",
    "imageUrl": "/assets/products/costena-roja-330-und-335.png",
    "price": 2500,
    "stock": 795,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 32
  },
  {
    "id": "poker-botella-330-und-135",
    "name": "POKER BOTELLA 330 UND",
    "presentation": "330 ml",
    "category": "cervezas",
    "imageUrl": "/assets/products/poker-botella-330-und-135.jpg",
    "price": 3000,
    "stock": 204,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 33
  },
  {
    "id": "coronita-und-76",
    "name": "CORONITA UND",
    "presentation": "Unidad",
    "category": "cervezas",
    "imageUrl": "/assets/products/coronita-und-76.jpg",
    "price": 4000,
    "stock": 1042,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 34
  },
  {
    "id": "corona-355-und-73",
    "name": "CORONA 355 UND",
    "presentation": "Unidad",
    "category": "cervezas",
    "imageUrl": "/assets/products/corona-355-und-73.jpg",
    "price": 7000,
    "stock": 93,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 35
  },
  {
    "id": "club-colombia-dorada-330-und-62",
    "name": "CLUB COLOMBIA DORADA 330 UND",
    "presentation": "330 ml",
    "category": "cervezas",
    "imageUrl": "/assets/products/club-colombia-dorada-330-und-62.jpg",
    "price": 4000,
    "stock": 221,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 36
  },
  {
    "id": "heineken-250ml-und-96",
    "name": "HEINEKEN 250ML UND",
    "presentation": "250 ml",
    "category": "cervezas",
    "imageUrl": "/assets/products/heineken-250ml-und-96.jpg",
    "price": 3000,
    "stock": 798,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 37
  },
  {
    "id": "costena-bacana-lata-und-269ml-77",
    "name": "COSTEÑA BACANA LATA UND 269ml",
    "presentation": "269 ml",
    "category": "cervezas",
    "imageUrl": "/assets/products/costena-bacana-lata-und-269ml-77.jpg",
    "price": 3000,
    "stock": 415,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 38
  },
  {
    "id": "aguila-lata-original-und-9",
    "name": "AGUILA LATA ORIGINAL UND",
    "presentation": "Lata",
    "category": "cervezas",
    "imageUrl": "/assets/products/aguila-lata-original-und-9.jpg",
    "price": 4000,
    "stock": 322,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 39
  },
  {
    "id": "poker-lata-und-136",
    "name": "POKER LATA UND",
    "presentation": "Lata",
    "category": "cervezas",
    "imageUrl": "/assets/products/poker-lata-und-136.jpg",
    "price": 4000,
    "stock": 232,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 40
  },
  {
    "id": "costenita-und-78",
    "name": "COSTEÑITA UND",
    "presentation": "Unidad",
    "category": "cervezas",
    "imageUrl": "/assets/products/costenita-und-78.jpg",
    "price": 3000,
    "stock": 207,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 41
  },
  {
    "id": "budweiser-lata-und-47",
    "name": "BUDWEISER LATA UND",
    "presentation": "Lata",
    "category": "cervezas",
    "imageUrl": "/assets/products/budweiser-lata-und-47.jpg",
    "price": 3000,
    "stock": 218,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 42
  },
  {
    "id": "miller-lite-und-122",
    "name": "MILLER LITE UND",
    "presentation": "Unidad",
    "category": "cervezas",
    "imageUrl": "/assets/products/miller-lite-und-122.jpg",
    "price": 3000,
    "stock": 195,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 43
  },
  {
    "id": "sixpack-coronita-346",
    "name": "SIXPACK CORONITA",
    "presentation": "Six Pack",
    "category": "cervezas",
    "imageUrl": "/assets/products/sixpack-coronita-346.png",
    "price": 18000,
    "stock": 25,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 44
  },
  {
    "id": "sixpack-coronita-250-214",
    "name": "SIXPACK CORONITA 250",
    "presentation": "Six Pack",
    "category": "cervezas",
    "imageUrl": "/assets/products/sixpack-coronita-250-214.jpg",
    "price": 22000,
    "stock": 25,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 44
  },
  {
    "id": "sixpack-aguila-original-lata-186",
    "name": "SIXPACK AGUILA ORIGINAL LATA",
    "presentation": "Six Pack",
    "category": "cervezas",
    "imageUrl": "/assets/products/sixpack-aguila-original-lata-186.jpg",
    "price": 23000,
    "stock": 25,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 45
  },
  {
    "id": "sixpack-poker-lata-225",
    "name": "SIXPACK POKER LATA",
    "presentation": "Six Pack",
    "category": "cervezas",
    "imageUrl": "/assets/products/sixpack-poker-lata-225.jpg",
    "price": 23000,
    "stock": 25,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 46
  },
  {
    "id": "sixpack-club-colombia-lata-dorada-281",
    "name": "SIXPACK CLUB COLOMBIA LATA DORADA",
    "presentation": "Six Pack",
    "category": "cervezas",
    "imageUrl": "/assets/products/sixpack-club-colombia-lata-dorada-281.jpg",
    "price": 23000,
    "stock": 25,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 47
  },
  {
    "id": "siapack-costena-lata-269-ml-218",
    "name": "SIAPACK COSTEÑA LATA 269 ml",
    "presentation": "Six Pack",
    "category": "cervezas",
    "imageUrl": "/assets/products/siapack-costena-lata-269-ml-218.jpg",
    "price": 18000,
    "stock": 25,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 48
  },
  {
    "id": "sixpack-heineken-250ml-311",
    "name": "SIXPACK HEINEKEN 250ML",
    "presentation": "Six Pack",
    "category": "cervezas",
    "imageUrl": "/assets/products/sixpack-heineken-250ml-311.png",
    "price": 18000,
    "stock": 25,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 49
  },
  {
    "id": "sixpack-heineken-330-199",
    "name": "SIXPACK HEINEKEN 330",
    "presentation": "Six Pack",
    "category": "cervezas",
    "imageUrl": "/assets/products/sixpack-heineken-330-199.jpg",
    "price": 26000,
    "stock": 25,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 49
  },
  {
    "id": "sixpack-heineken-lata-222",
    "name": "SIXPACK HEINEKEN LATA",
    "presentation": "Six Pack",
    "category": "cervezas",
    "imageUrl": "/assets/products/sixpack-heineken-lata-222.png",
    "price": 18000,
    "stock": 25,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 49
  },
  {
    "id": "sixpack-stella-botella-204",
    "name": "SIXPACK STELLA BOTELLA",
    "presentation": "Six Pack",
    "category": "cervezas",
    "imageUrl": "/assets/products/sixpack-stella-botella-204.png",
    "price": 28000,
    "stock": 25,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 50
  },
  {
    "id": "sixpack-stella-lata-206",
    "name": "SIXPACK STELLA LATA",
    "presentation": "Six Pack",
    "category": "cervezas",
    "imageUrl": "/assets/products/sixpack-stella-lata-206.jpg",
    "price": 23000,
    "stock": 25,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 50
  },
  {
    "id": "hielo-3-kilos-100",
    "name": "HIELO 3 KILOS",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/hielo-3-kilos-100.jpg",
    "price": 6000,
    "stock": 18,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 71
  },
  {
    "id": "agua-cielo-278",
    "name": "AGUA CIELO",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/agua-cielo-278.jpg",
    "price": 2000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 72
  },
  {
    "id": "agua-cristal-con-gas-3",
    "name": "AGUA CRISTAL CON GAS",
    "presentation": "Unidad",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/agua-cristal-con-gas-3.jpg",
    "price": 2000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 72
  },
  {
    "id": "agua-pet-600-ml-270",
    "name": "AGUA PET 600 ML",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/agua-pet-600-ml-270.jpg",
    "price": 2000,
    "stock": 152,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 72
  },
  {
    "id": "agua-pet-600-x-24-323",
    "name": "Agua pet 600 x 24",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/agua-pet-600-x-24-323.jpg",
    "price": 24000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 72
  },
  {
    "id": "bretana-1-5-40",
    "name": "BRETAÑA 1,5",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/bretana-1-5-40.jpg",
    "price": 4000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 73
  },
  {
    "id": "bretana-con-alcohol-lata-329",
    "name": "BRETAÑA CON ALCOHOL LATA",
    "presentation": "Lata",
    "category": "otros",
    "imageUrl": "/assets/products/bretana-con-alcohol-lata-329.jpg",
    "price": 7000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 73
  },
  {
    "id": "schiweppes-soda-pet-400-149",
    "name": "SCHIWEPPES SODA PET 400",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/schiweppes-soda-pet-400-149.jpg",
    "price": 2500,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 73
  },
  {
    "id": "soda-162",
    "name": "SODA",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/soda-162.jpg",
    "price": 3500,
    "stock": 39,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 73
  },
  {
    "id": "coca-cola-1-5-pet-67",
    "name": "COCA COLA 1.5 PET",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/coca-cola-1-5-pet-67.jpg",
    "price": 7000,
    "stock": 2,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 74
  },
  {
    "id": "cocacola-400pet-68",
    "name": "COCACOLA 400PET",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/cocacola-400pet-68.jpg",
    "price": 5000,
    "stock": 10,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 74
  },
  {
    "id": "cocacola-cero-69",
    "name": "COCACOLA CERO",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/cocacola-cero-69.jpg",
    "price": 2500,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 74
  },
  {
    "id": "cocacola-mini-70",
    "name": "COCACOLA MINI",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/cocacola-mini-70.jpg",
    "price": 2000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 74
  },
  {
    "id": "gatorade-93",
    "name": "GATORADE",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/gatorade-93.jpg",
    "price": 4000,
    "stock": 43,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 75
  },
  {
    "id": "gatorade-pacax12-195",
    "name": "GATORADE PACAX12",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/gatorade-pacax12-195.jpg",
    "price": 35000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 75
  },
  {
    "id": "sporade-und-250",
    "name": "SPORADE UND",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/sporade-und-250.jpg",
    "price": 3000,
    "stock": 157,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 75
  },
  {
    "id": "electrolic-84",
    "name": "ELECTROLIC",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/electrolic-84.jpg",
    "price": 10000,
    "stock": 29,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 76
  },
  {
    "id": "de-todito-165-79",
    "name": "DE TODITO 165",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/de-todito-165-79.jpg",
    "price": 8500,
    "stock": 29,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 77
  },
  {
    "id": "de-todito-65g-80",
    "name": "DE TODITO 65G",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/de-todito-65g-80.jpg",
    "price": 5000,
    "stock": 21,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 77
  },
  {
    "id": "cigarrillo-romans-59",
    "name": "CIGARRILLO ROMANS",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/cigarrillo-romans-59.jpg",
    "price": 8000,
    "stock": 28,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 78
  },
  {
    "id": "cigarrillos-luky-60",
    "name": "CIGARRILLOS LUKY",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/cigarrillos-luky-60.jpg",
    "price": 8000,
    "stock": 66,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 78
  },
  {
    "id": "und-luky-351",
    "name": "UND LUKY",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/und-luky-351.jpg",
    "price": 1000,
    "stock": 75,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 78
  },
  {
    "id": "escencia-vaper-stlth-86",
    "name": "ESCENCIA VAPER STLTH",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/escencia-vaper-stlth-86.jpg",
    "price": 15000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 79
  },
  {
    "id": "kit-vaper-escencia-stlth-104",
    "name": "KIT VAPER + ESCENCIA STLTH",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/kit-vaper-escencia-stlth-104.jpg",
    "price": 27000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 79
  },
  {
    "id": "vaper-15mil-puff-364",
    "name": "VAPER 15MIL PUFF",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/vaper-15mil-puff-364.jpg",
    "price": 35000,
    "stock": 1,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 79
  },
  {
    "id": "vaper-30-mil-puff-363",
    "name": "VAPER 30 MIL PUFF",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/vaper-30-mil-puff-363.jpg",
    "price": 50000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 79
  },
  {
    "id": "vaper-5mil-puff-365",
    "name": "VAPER 5MIL PUFF",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/vaper-5mil-puff-365.jpg",
    "price": 25000,
    "stock": 3,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 79
  },
  {
    "id": "vaper-airfuzz-20mil-puff-385",
    "name": "VAPER AIRFUZZ 20MIL PUFF",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/vaper-airfuzz-20mil-puff-385.jpg",
    "price": 70000,
    "stock": 5,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 79
  },
  {
    "id": "vaper-elux-18mil-puff-387",
    "name": "VAPER ELUX 18MIL PUFF",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/vaper-elux-18mil-puff-387.jpg",
    "price": 40000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 79
  },
  {
    "id": "vaper-mote-25mil-puff-386",
    "name": "VAPER MOTE 25MIL PUFF",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/vaper-mote-25mil-puff-386.jpg",
    "price": 70000,
    "stock": 4,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 79
  },
  {
    "id": "vaper-rams-bar-30-mil-pff-384",
    "name": "VAPER RAMS BAR 30 MIL PFF",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/vaper-rams-bar-30-mil-pff-384.jpg",
    "price": 70000,
    "stock": 19,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 79
  },
  {
    "id": "aguila-lata-original-x24-185",
    "name": "AGUILA LATA ORIGINAL x24",
    "presentation": "Paca / Caja",
    "category": "cervezas",
    "imageUrl": "/assets/products/aguila-lata-original-x24-185.jpg",
    "price": 82000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 110
  },
  {
    "id": "aguila-ligth-330-x30-187",
    "name": "AGUILA LIGTH 330 X30",
    "presentation": "Paca / Caja",
    "category": "cervezas",
    "imageUrl": "/assets/products/aguila-ligth-330-x30-187.jpg",
    "price": 78000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 110
  },
  {
    "id": "aguila-ligth-lata-269-x24-188",
    "name": "AGUILA LIGTH LATA 269 X24",
    "presentation": "Paca / Caja",
    "category": "cervezas",
    "imageUrl": "/assets/products/aguila-ligth-lata-269-x24-188.png",
    "price": 58000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 110
  },
  {
    "id": "aguila-original-330-x30-230",
    "name": "AGUILA ORIGINAL 330 X30",
    "presentation": "Paca / Caja",
    "category": "cervezas",
    "imageUrl": "/assets/products/aguila-original-330-x30-230.jpg",
    "price": 80000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 110
  },
  {
    "id": "aguila-original-330-x30-und-332",
    "name": "AGUILA ORIGINAL 330 X30 UND",
    "presentation": "Paca / Caja",
    "category": "cervezas",
    "imageUrl": "/assets/products/aguila-original-330-x30-und-332.jpg",
    "price": 73000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 110
  },
  {
    "id": "andina-ligth-g269x24-15",
    "name": "ANDINA LIGTH G269X24",
    "presentation": "Paca / Caja",
    "category": "cervezas",
    "imageUrl": "/assets/products/andina-ligth-g269x24-15.jpg",
    "price": 2000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 110
  },
  {
    "id": "andina-ligth-lata-237cm-x24-16",
    "name": "ANDINA LIGTH LATA 237CM X24",
    "presentation": "Paca / Caja",
    "category": "cervezas",
    "imageUrl": "/assets/products/andina-ligth-lata-237cm-x24-16.jpg",
    "price": 2000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 110
  },
  {
    "id": "bahia-light-lata-x24-316",
    "name": "BAHIA LIGHT LATA X24",
    "presentation": "Paca / Caja",
    "category": "cervezas",
    "imageUrl": "/assets/products/bahia-light-lata-x24-316.jpg",
    "price": 45000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 110
  },
  {
    "id": "becks-botella-x24-193",
    "name": "BECKS BOTELLA x24",
    "presentation": "Paca / Caja",
    "category": "cervezas",
    "imageUrl": "/assets/products/becks-botella-x24-193.jpg",
    "price": 45000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 110
  },
  {
    "id": "budweiser-botella-x24-caja-252",
    "name": "BUDWEISER BOTELLA X24 CAJA",
    "presentation": "Paca / Caja",
    "category": "cervezas",
    "imageUrl": "/assets/products/budweiser-botella-x24-caja-252.jpg",
    "price": 55000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 110
  },
  {
    "id": "budweiser-lata-x24-220",
    "name": "BUDWEISER LATA X24",
    "presentation": "Paca / Caja",
    "category": "cervezas",
    "imageUrl": "/assets/products/budweiser-lata-x24-220.png",
    "price": 65000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 110
  },
  {
    "id": "budweiser-lata-x24-339",
    "name": "BUDWEISER LATA X24",
    "presentation": "Paca / Caja",
    "category": "cervezas",
    "imageUrl": "/assets/products/budweiser-lata-x24-339.jpg",
    "price": 55000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 110
  },
  {
    "id": "bush-lata-x24-231",
    "name": "BUSH LATA X24",
    "presentation": "Paca / Caja",
    "category": "cervezas",
    "imageUrl": "/assets/products/bush-lata-x24-231.jpg",
    "price": 40000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 110
  },
  {
    "id": "club-colombia-330x30-207",
    "name": "CLUB COLOMBIA 330X30",
    "presentation": "Paca / Caja",
    "category": "cervezas",
    "imageUrl": "/assets/products/club-colombia-330x30-207.jpg",
    "price": 98000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 110
  },
  {
    "id": "club-colombia-doblemaltax30-210",
    "name": "CLUB COLOMBIA DOBLEMALTAX30",
    "presentation": "Paca / Caja",
    "category": "cervezas",
    "imageUrl": "/assets/products/club-colombia-doblemaltax30-210.png",
    "price": 70000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 110
  },
  {
    "id": "club-colombia-lata-x24-un-paca-280",
    "name": "CLUB COLOMBIA LATA X24 UN PACA",
    "presentation": "Paca / Caja",
    "category": "cervezas",
    "imageUrl": "/assets/products/club-colombia-lata-x24-un-paca-280.jpg",
    "price": 84000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 110
  },
  {
    "id": "club-colombia-roja-lata-x24-208",
    "name": "CLUB COLOMBIA ROJA LATA X24",
    "presentation": "Paca / Caja",
    "category": "cervezas",
    "imageUrl": "/assets/products/club-colombia-roja-lata-x24-208.jpg",
    "price": 73000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 110
  },
  {
    "id": "corona-355-x24-211",
    "name": "CORONA 355 X24",
    "presentation": "Paca / Caja",
    "category": "cervezas",
    "imageUrl": "/assets/products/corona-355-x24-211.jpg",
    "price": 115000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 110
  },
  {
    "id": "coronita-250-x24-213",
    "name": "CORONITA 250 X24",
    "presentation": "Paca / Caja",
    "category": "cervezas",
    "imageUrl": "/assets/products/coronita-250-x24-213.jpg",
    "price": 85000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 110
  },
  {
    "id": "coronita-x24-343",
    "name": "CORONITA X24",
    "presentation": "Paca / Caja",
    "category": "cervezas",
    "imageUrl": "/assets/products/coronita-x24-343.png",
    "price": 75000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 110
  },
  {
    "id": "costena-lata-330ml-x24-367",
    "name": "COSTEÑA LATA 330ml x24",
    "presentation": "Paca / Caja",
    "category": "cervezas",
    "imageUrl": "/assets/products/costena-lata-330ml-x24-367.png",
    "price": 72000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 110
  },
  {
    "id": "costena-lata-x24-344",
    "name": "COSTEÑA LATA X24",
    "presentation": "Paca / Caja",
    "category": "cervezas",
    "imageUrl": "/assets/products/costena-lata-x24-344.png",
    "price": 55000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 110
  },
  {
    "id": "costena-latax24-269-ml-217",
    "name": "COSTEÑA LATAX24 269 ml",
    "presentation": "Paca / Caja",
    "category": "cervezas",
    "imageUrl": "/assets/products/costena-latax24-269-ml-217.jpg",
    "price": 65000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 110
  },
  {
    "id": "costena-roja-botella-x30-345",
    "name": "COSTEÑA ROJA BOTELLA X30",
    "presentation": "Paca / Caja",
    "category": "cervezas",
    "imageUrl": "/assets/products/costena-roja-botella-x30-345.png",
    "price": 55000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 110
  },
  {
    "id": "costenitax38-219",
    "name": "COSTEÑITAX38",
    "presentation": "Paca / Caja",
    "category": "cervezas",
    "imageUrl": "/assets/products/costenitax38-219.jpg",
    "price": 82000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 110
  },
  {
    "id": "electrolic-caja-x12-und-322",
    "name": "Electrolic caja x12 und",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/electrolic-caja-x12-und-322.jpg",
    "price": 84000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 110
  },
  {
    "id": "heineken-250-x24-196",
    "name": "HEINEKEN 250 X24",
    "presentation": "Paca / Caja",
    "category": "cervezas",
    "imageUrl": "/assets/products/heineken-250-x24-196.jpg",
    "price": 65000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 110
  },
  {
    "id": "heineken-330-x24-198",
    "name": "HEINEKEN 330 X24",
    "presentation": "Paca / Caja",
    "category": "cervezas",
    "imageUrl": "/assets/products/heineken-330-x24-198.jpg",
    "price": 86000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 110
  },
  {
    "id": "heineken-lata-x24-221",
    "name": "HEINEKEN LATA X24",
    "presentation": "Paca / Caja",
    "category": "cervezas",
    "imageUrl": "/assets/products/heineken-lata-x24-221.jpg",
    "price": 68000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 110
  },
  {
    "id": "like-caja-x24-328",
    "name": "LIKE CAJA X24",
    "presentation": "Paca / Caja",
    "category": "cervezas",
    "imageUrl": "/assets/products/like-caja-x24-328.jpg",
    "price": 120000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 110
  },
  {
    "id": "miller-botellax24-340",
    "name": "MILLER BOTELLAX24",
    "presentation": "Paca / Caja",
    "category": "cervezas",
    "imageUrl": "/assets/products/miller-botellax24-340.jpg",
    "price": 55000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 110
  },
  {
    "id": "miller-lite-x24-194",
    "name": "MILLER LITE X24",
    "presentation": "Paca / Caja",
    "category": "cervezas",
    "imageUrl": "/assets/products/miller-lite-x24-194.jpg",
    "price": 60000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 110
  },
  {
    "id": "old-parr-1000ml-caja-x12-321",
    "name": "Old Parr 1000ml Caja x12",
    "presentation": "1000 ml · Litro",
    "category": "whisky",
    "imageUrl": "/assets/products/old-parr-1000ml-caja-x12-321.webp",
    "price": 1924300,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 110
  },
  {
    "id": "poker-botella-330-x30-342",
    "name": "POKER BOTELLA 330 X30",
    "presentation": "Paca / Caja",
    "category": "cervezas",
    "imageUrl": "/assets/products/poker-botella-330-x30-342.jpg",
    "price": 72000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 110
  },
  {
    "id": "poker-lata-x24-224",
    "name": "POKER LATA X24",
    "presentation": "Paca / Caja",
    "category": "cervezas",
    "imageUrl": "/assets/products/poker-lata-x24-224.jpg",
    "price": 85000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 110
  },
  {
    "id": "smirnoff-green-x24-245",
    "name": "SMIRNOFF GREEN X24",
    "presentation": "Paca / Caja",
    "category": "cervezas",
    "imageUrl": "/assets/products/smirnoff-green-x24-245.jpg",
    "price": 195000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 110
  },
  {
    "id": "smirnoff-green-x24-al-mayor-246",
    "name": "SMIRNOFF GREEN X24 AL MAYOR",
    "presentation": "Paca / Caja",
    "category": "cervezas",
    "imageUrl": "/assets/products/smirnoff-green-x24-al-mayor-246.jpg",
    "price": 158600,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 110
  },
  {
    "id": "smirnoff-ice-red-al-por-mayor-x24-255",
    "name": "SMIRNOFF ICE RED AL POR MAYOR X24",
    "presentation": "Paca / Caja",
    "category": "cervezas",
    "imageUrl": "/assets/products/smirnoff-ice-red-al-por-mayor-x24-255.jpg",
    "price": 159000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 110
  },
  {
    "id": "smirnoff-ice-red-x24-254",
    "name": "SMIRNOFF ICE RED X24",
    "presentation": "Paca / Caja",
    "category": "cervezas",
    "imageUrl": "/assets/products/smirnoff-ice-red-x24-254.jpg",
    "price": 195000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 110
  },
  {
    "id": "soda-bretana-pacax24-202",
    "name": "SODA BRETAÑA PACAX24",
    "presentation": "Paca / Caja",
    "category": "otros",
    "imageUrl": "/assets/products/soda-bretana-pacax24-202.jpg",
    "price": 44000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 110
  },
  {
    "id": "sporade-paca-x12-251",
    "name": "SPORADE PACA X12",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/sporade-paca-x12-251.jpg",
    "price": 25900,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 110
  },
  {
    "id": "stella-botellax24-203",
    "name": "STELLA BOTELLAX24",
    "presentation": "Paca / Caja",
    "category": "cervezas",
    "imageUrl": "/assets/products/stella-botellax24-203.jpg",
    "price": 110000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 110
  },
  {
    "id": "stella-lata-x24-205",
    "name": "STELLA LATA X24",
    "presentation": "Paca / Caja",
    "category": "cervezas",
    "imageUrl": "/assets/products/stella-lata-x24-205.jpg",
    "price": 87000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 110
  },
  {
    "id": "aguardiente-real-375ml-379",
    "name": "AGUARDIENTE REAL 375ML",
    "presentation": "375 ml · Media",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/aguardiente-real-375ml-379.jpg",
    "price": 30500,
    "stock": 2,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "aguardiente-real-750-ml-331",
    "name": "AGUARDIENTE REAL 750 ML",
    "presentation": "750 ml",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/aguardiente-real-750-ml-331.jpg",
    "price": 58000,
    "stock": 2,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "aguila-light-330-lata-388",
    "name": "AGUILA LIGHT 330 LATA",
    "presentation": "330 ml",
    "category": "cervezas",
    "imageUrl": "/assets/products/aguila-light-330-lata-388.jpg",
    "price": 3500,
    "stock": 34,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "aguila-ligth-330-und-10",
    "name": "AGUILA LIGTH 330 UND",
    "presentation": "330 ml",
    "category": "cervezas",
    "imageUrl": "/assets/products/aguila-ligth-330-und-10.png",
    "price": 3000,
    "stock": 91,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "aguila-original-lata-269ml-353",
    "name": "AGUILA ORIGINAL LATA 269ML",
    "presentation": "269 ml",
    "category": "cervezas",
    "imageUrl": "/assets/products/aguila-original-lata-269ml-353.jpg",
    "price": 2500,
    "stock": 87,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "antioqueno-2000-ml-17",
    "name": "ANTIOQUEÑO 2000 ML",
    "presentation": "Garrafa",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/antioqueno-2000-ml-17.jpg",
    "price": 128000,
    "stock": 1,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "antioqueno-tapa-azul-botella-litro-277",
    "name": "ANTIOQUEÑO TAPA AZUL BOTELLA LITRO",
    "presentation": "1000 ml · Litro",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/antioqueno-tapa-azul-botella-litro-277.jpg",
    "price": 73000,
    "stock": 1,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "aspirina-25",
    "name": "ASPIRINA",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/aspirina-25.jpg",
    "price": 1800,
    "stock": 15,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "baileys-30",
    "name": "BAILEYS",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/baileys-30.jpg",
    "price": 80000,
    "stock": 3,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "balantine-750-31",
    "name": "BALANTINE 750",
    "presentation": "750 ml",
    "category": "otros",
    "imageUrl": "/assets/products/balantine-750-31.jpg",
    "price": 115000,
    "stock": 1,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "bateria-brass-383",
    "name": "BATERIA BRASS",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/bateria-brass-383.jpg",
    "price": 40000,
    "stock": 19,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "bbc-fourpack-192",
    "name": "BBC FOURPACK",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/bbc-fourpack-192.jpg",
    "price": 15000,
    "stock": 25,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "bom-bom-282",
    "name": "BOM-BOM",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/bom-bom-282.jpg",
    "price": 1000,
    "stock": 12,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "bond-fiest-39",
    "name": "BOND FIEST",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/bond-fiest-39.jpg",
    "price": 5000,
    "stock": 35,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "brandy-5-estrellas-247",
    "name": "BRANDY 5 ESTRELLAS",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/brandy-5-estrellas-247.jpg",
    "price": 39000,
    "stock": 1,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "buchana-18-anos-750-41",
    "name": "BUCHANA 18 AÑOS 750",
    "presentation": "750 ml",
    "category": "whisky",
    "imageUrl": "/assets/products/buchana-18-anos-750-41.jpg",
    "price": 420000,
    "stock": 8,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "buchana-master-1000-ml-44",
    "name": "BUCHANA MASTER 1000 ML",
    "presentation": "1000 ml · Litro",
    "category": "whisky",
    "imageUrl": "/assets/products/buchana-master-1000-ml-44.jpg",
    "price": 275000,
    "stock": 5,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "buchanans-deluxe-12-anos-200ml-390",
    "name": "BUCHANANS DELUXE 12 AÑOS 200ML",
    "presentation": "Unidad",
    "category": "whisky",
    "imageUrl": "/assets/products/buchanans-deluxe-12-anos-200ml-390.jpg",
    "price": 60000,
    "stock": 5,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "buchanna-two-soul-266",
    "name": "BUCHANNA TWO SOUL",
    "presentation": "Unidad",
    "category": "whisky",
    "imageUrl": "/assets/products/buchanna-two-soul-266.jpg",
    "price": 200000,
    "stock": 4,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "capsulas-importadas-382",
    "name": "CAPSULAS IMPORTADAS",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/capsulas-importadas-382.jpg",
    "price": 70000,
    "stock": 13,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "capsulas-nacionales-381",
    "name": "CAPSULAS NACIONALES",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/capsulas-nacionales-381.jpg",
    "price": 50000,
    "stock": 5,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "chicharron-pequeno-15g-50",
    "name": "CHICHARRON PEQUEÑO 15G",
    "presentation": "Unidad",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/chicharron-pequeno-15g-50.jpg",
    "price": 3500,
    "stock": 14,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "chiclets-adams-51",
    "name": "CHICLETS ADAMS",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/chiclets-adams-51.jpg",
    "price": 500,
    "stock": 11,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "club-colombia-dorada-lata-und-279",
    "name": "CLUB COLOMBIA DORADA LATA UND",
    "presentation": "Lata",
    "category": "cervezas",
    "imageUrl": "/assets/products/club-colombia-dorada-lata-und-279.jpg",
    "price": 4000,
    "stock": 157,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "cola-y-pola-lata-305",
    "name": "COLA Y POLA LATA",
    "presentation": "Lata",
    "category": "cervezas",
    "imageUrl": "/assets/products/cola-y-pola-lata-305.jpg",
    "price": 3500,
    "stock": 34,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "doble-sello-negro-700-81",
    "name": "DOBLE SELLO NEGRO 700",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/doble-sello-negro-700-81.jpg",
    "price": 180000,
    "stock": 5,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "dolex-forte-359",
    "name": "DOLEX FORTE",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/dolex-forte-359.jpg",
    "price": 2500,
    "stock": 25,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "encendedor-85",
    "name": "ENCENDEDOR",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/encendedor-85.jpg",
    "price": 1000,
    "stock": 38,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "four-loko-90",
    "name": "FOUR LOKO",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/four-loko-90.jpg",
    "price": 20000,
    "stock": 3,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "gomas-bitez-2000mg-380",
    "name": "GOMAS BITEZ 2000MG",
    "presentation": "Garrafa",
    "category": "otros",
    "imageUrl": "/assets/products/gomas-bitez-2000mg-380.jpg",
    "price": 25000,
    "stock": 59,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "haig-club-packts-200ml-304",
    "name": "HAIG CLUB PACKTS 200ML",
    "presentation": "Unidad",
    "category": "cervezas",
    "imageUrl": "/assets/products/haig-club-packts-200ml-304.jpg",
    "price": 25000,
    "stock": 25,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "halls-94",
    "name": "HALLS",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/halls-94.jpg",
    "price": 2000,
    "stock": 1,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "heineken-lata-und-98",
    "name": "HEINEKEN LATA UND",
    "presentation": "Lata",
    "category": "cervezas",
    "imageUrl": "/assets/products/heineken-lata-und-98.jpg",
    "price": 3000,
    "stock": 26,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "licor-de-ron-medellin-750-361",
    "name": "LICOR DE RON MEDELLIN 750",
    "presentation": "750 ml",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/licor-de-ron-medellin-750-361.jpg",
    "price": 49000,
    "stock": 1,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "like-314",
    "name": "LIKE",
    "presentation": "Unidad",
    "category": "cervezas",
    "imageUrl": "/assets/products/like-314.jpg",
    "price": 6000,
    "stock": 49,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "mani-con-pasas-372",
    "name": "MANI CON PASAS",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/mani-con-pasas-372.jpg",
    "price": 3000,
    "stock": 36,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "medellin-3-anos-750-118",
    "name": "MEDELLIN 3 AÑOS 750",
    "presentation": "750 ml",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/medellin-3-anos-750-118.jpg",
    "price": 64000,
    "stock": 6,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "medellin-3-anos-litro-120",
    "name": "MEDELLIN 3 AÑOS LITRO",
    "presentation": "1000 ml · Litro",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/medellin-3-anos-litro-120.jpg",
    "price": 75000,
    "stock": 3,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "nativa-330-und-349",
    "name": "NATIVA 330 UND",
    "presentation": "330 ml",
    "category": "cervezas",
    "imageUrl": "/assets/products/nativa-330-und-349.jpg",
    "price": 2000,
    "stock": 225,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "papitas-128",
    "name": "PAPITAS",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/papitas-128.jpg",
    "price": 3500,
    "stock": 16,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "poker-lata-269-ml-306",
    "name": "POKER LATA 269 ML",
    "presentation": "269 ml",
    "category": "cervezas",
    "imageUrl": "/assets/products/poker-lata-269-ml-306.png",
    "price": 3000,
    "stock": 15,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "redbull-139",
    "name": "REDBULL",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/redbull-139.jpg",
    "price": 7000,
    "stock": 18,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "sello-negro-1000-151",
    "name": "SELLO NEGRO 1000",
    "presentation": "1000 ml · Litro",
    "category": "otros",
    "imageUrl": "/assets/products/sello-negro-1000-151.jpg",
    "price": 190000,
    "stock": 4,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "sello-negro-700-152",
    "name": "SELLO NEGRO 700",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/sello-negro-700-152.jpg",
    "price": 165000,
    "stock": 4,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "sello-rojo-1000ml-153",
    "name": "SELLO ROJO 1000ML",
    "presentation": "1000 ml · Litro",
    "category": "otros",
    "imageUrl": "/assets/products/sello-rojo-1000ml-153.jpg",
    "price": 105000,
    "stock": 6,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "sello-rojo-750ml-154",
    "name": "SELLO ROJO 750ML",
    "presentation": "750 ml",
    "category": "otros",
    "imageUrl": "/assets/products/sello-rojo-750ml-154.jpg",
    "price": 85000,
    "stock": 8,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "sixpack-aguila-lata-269ml-if-360",
    "name": "SIXPACK AGUILA LATA 269ML IF",
    "presentation": "Six Pack",
    "category": "cervezas",
    "imageUrl": "/assets/products/sixpack-aguila-lata-269ml-if-360.jpg",
    "price": 18000,
    "stock": 25,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "sixpack-aguila-ligth-lata-269-189",
    "name": "SIXPACK AGUILA LIGTH LATA 269",
    "presentation": "Six Pack",
    "category": "cervezas",
    "imageUrl": "/assets/products/sixpack-aguila-ligth-lata-269-189.jpg",
    "price": 15000,
    "stock": 25,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "sixpack-budweiser-lata-310",
    "name": "SIXPACK BUDWEISER LATA",
    "presentation": "Six Pack",
    "category": "cervezas",
    "imageUrl": "/assets/products/sixpack-budweiser-lata-310.jpg",
    "price": 18000,
    "stock": 25,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "sixpack-club-colombia-roja-lata-209",
    "name": "SIXPACK CLUB COLOMBIA ROJA LATA",
    "presentation": "Six Pack",
    "category": "cervezas",
    "imageUrl": "/assets/products/sixpack-club-colombia-roja-lata-209.jpg",
    "price": 19500,
    "stock": 25,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "sixpack-cola-y-pola-347",
    "name": "SIXPACK COLA Y POLA",
    "presentation": "Six Pack",
    "category": "cervezas",
    "imageUrl": "/assets/products/sixpack-cola-y-pola-347.jpg",
    "price": 15000,
    "stock": 25,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "sixpack-corona-355-212",
    "name": "SIXPACK CORONA 355",
    "presentation": "Six Pack",
    "category": "cervezas",
    "imageUrl": "/assets/products/sixpack-corona-355-212.jpg",
    "price": 29000,
    "stock": 25,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "sixpack-costena-lata-330ml-368",
    "name": "SIXPACK COSTEÑA LATA 330ML",
    "presentation": "Six Pack",
    "category": "cervezas",
    "imageUrl": "/assets/products/sixpack-costena-lata-330ml-368.png",
    "price": 20000,
    "stock": 25,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "sixpack-poker-269-ml-307",
    "name": "SIXPACK POKER 269 ML",
    "presentation": "Six Pack",
    "category": "cervezas",
    "imageUrl": "/assets/products/sixpack-poker-269-ml-307.png",
    "price": 18000,
    "stock": 25,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "sixpack-poker-269-santa-ana-355",
    "name": "SIXPACK POKER 269 SANTA ANA",
    "presentation": "Six Pack",
    "category": "cervezas",
    "imageUrl": "/assets/products/sixpack-poker-269-santa-ana-355.jpg",
    "price": 15000,
    "stock": 25,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "smirnoff-green-apple-und-156",
    "name": "SMIRNOFF GREEN APPLE UND",
    "presentation": "Unidad",
    "category": "cervezas",
    "imageUrl": "/assets/products/smirnoff-green-apple-und-156.jpg",
    "price": 9000,
    "stock": 26,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "smirnoff-ice-original-und-157",
    "name": "SMIRNOFF ICE ORIGINAL UND",
    "presentation": "Unidad",
    "category": "cervezas",
    "imageUrl": "/assets/products/smirnoff-ice-original-und-157.jpg",
    "price": 9000,
    "stock": 22,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "smirnoff-tamarindo-376",
    "name": "SMIRNOFF TAMARINDO",
    "presentation": "Unidad",
    "category": "cervezas",
    "imageUrl": "/assets/products/smirnoff-tamarindo-376.jpg",
    "price": 60000,
    "stock": 9,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "stella-botella-und-168",
    "name": "STELLA BOTELLA UND",
    "presentation": "Botella",
    "category": "cervezas",
    "imageUrl": "/assets/products/stella-botella-und-168.png",
    "price": 6000,
    "stock": 1,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "trident-mediano-283",
    "name": "TRIDENT MEDIANO",
    "presentation": "375 ml · Media",
    "category": "otros",
    "imageUrl": "/assets/products/trident-mediano-283.jpg",
    "price": 2000,
    "stock": 27,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "und-roman-352",
    "name": "UND ROMAN",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/und-roman-352.jpg",
    "price": 800,
    "stock": 9,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "vino-rosaleda-326",
    "name": "VINO ROSALEDA",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/vino-rosaleda-326.jpg",
    "price": 45000,
    "stock": 1,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 120
  },
  {
    "id": "3-cordillera-und-1",
    "name": "3 CORDILLERA UND",
    "presentation": "Unidad",
    "category": "cervezas",
    "imageUrl": "/assets/products/3-cordillera-und-1.jpg",
    "price": 5000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "absolut-50cc-2",
    "name": "ABSOLUT 50CC",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/absolut-50cc-2.jpg",
    "price": 10000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "agua-inn-4",
    "name": "AGUA INN",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/agua-inn-4.png",
    "price": 1500,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "agua-inn-x12-184",
    "name": "AGUA INN X12",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/agua-inn-x12-184.jpg",
    "price": 11000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "agua-litro-330",
    "name": "AGUA LITRO",
    "presentation": "1000 ml · Litro",
    "category": "otros",
    "imageUrl": "/assets/products/agua-litro-330.jpg",
    "price": 3000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "aguardiente-amarillo-375ml-313",
    "name": "AGUARDIENTE AMARILLO 375ML",
    "presentation": "375 ml · Media",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/aguardiente-amarillo-375ml-313.jpg",
    "price": 30000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "aguardiente-amarillo-litro-tetra-276",
    "name": "AGUARDIENTE AMARILLO LITRO TETRA",
    "presentation": "1000 ml · Litro",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/aguardiente-amarillo-litro-tetra-276.jpg",
    "price": 62000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "aguardiente-cana-sin-azucar-375-5",
    "name": "AGUARDIENTE CAÑA SIN AZUCAR 375",
    "presentation": "375 ml · Media",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/aguardiente-cana-sin-azucar-375-5.jpg",
    "price": 19000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "aguardiente-cana-sin-azucar-750-6",
    "name": "AGUARDIENTE CAÑA SIN AZUCAR 750",
    "presentation": "750 ml",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/aguardiente-cana-sin-azucar-750-6.png",
    "price": 30000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "aguardiente-cristal-xs-375-7",
    "name": "AGUARDIENTE CRISTAL XS 375",
    "presentation": "375 ml · Media",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/aguardiente-cristal-xs-375-7.png",
    "price": 24000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "aguardiente-real-litro-362",
    "name": "AGUARDIENTE REAL LITRO",
    "presentation": "1000 ml · Litro",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/aguardiente-real-litro-362.jpg",
    "price": 57000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "aguila-lata-original-269-und-if-319",
    "name": "AGUILA LATA ORIGINAL 269 UND IF",
    "presentation": "269 ml",
    "category": "cervezas",
    "imageUrl": "/assets/products/aguila-lata-original-269-und-if-319.jpg",
    "price": 3000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "aguila-ligth-lata-269-und-11",
    "name": "AGUILA LIGTH LATA 269 UND",
    "presentation": "269 ml",
    "category": "cervezas",
    "imageUrl": "/assets/products/aguila-ligth-lata-269-und-11.jpg",
    "price": 2500,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "aguila-ligth-litro-und-12",
    "name": "AGUILA LIGTH LITRO UND",
    "presentation": "1000 ml · Litro",
    "category": "cervezas",
    "imageUrl": "/assets/products/aguila-ligth-litro-und-12.jpg",
    "price": 6000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "aguila-ligth-litro-x13-190",
    "name": "AGUILA LIGTH LITRO X13",
    "presentation": "1000 ml · Litro",
    "category": "cervezas",
    "imageUrl": "/assets/products/aguila-ligth-litro-x13-190.jpg",
    "price": 70000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "aguila-original-330-x-30-338",
    "name": "AGUILA ORIGINAL 330 X 30",
    "presentation": "330 ml",
    "category": "cervezas",
    "imageUrl": "/assets/products/aguila-original-330-x-30-338.jpg",
    "price": 72000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "aguila-original-lata-269-paca-if-320",
    "name": "AGUILA ORIGINAL LATA 269 PACA IF",
    "presentation": "269 ml",
    "category": "cervezas",
    "imageUrl": "/assets/products/aguila-original-lata-269-paca-if-320.jpg",
    "price": 60000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "aguila-original-litro-und-14",
    "name": "AGUILA ORIGINAL LITRO UND",
    "presentation": "1000 ml · Litro",
    "category": "cervezas",
    "imageUrl": "/assets/products/aguila-original-litro-und-14.jpg",
    "price": 7000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "aguila-original-litrox13-191",
    "name": "AGUILA ORIGINAL LITROX13",
    "presentation": "1000 ml · Litro",
    "category": "cervezas",
    "imageUrl": "/assets/products/aguila-original-litrox13-191.jpg",
    "price": 72000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "amarillo-litro-vidrio-369",
    "name": "AMARILLO LITRO VIDRIO",
    "presentation": "1000 ml · Litro",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/amarillo-litro-vidrio-369.jpg",
    "price": 75000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "antioqueno-botella-litro-nuevo-item-333",
    "name": "ANTIOQUEÑO BOTELLA LITRO NUEVO ITEM",
    "presentation": "1000 ml · Litro",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/antioqueno-botella-litro-nuevo-item-333.jpg",
    "price": 60000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "bacardi-anejo-26",
    "name": "BACARDI AÑEJO",
    "presentation": "Unidad",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/bacardi-anejo-26.jpg",
    "price": 47000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "bacardi-apple-27",
    "name": "BACARDI APPLE",
    "presentation": "Unidad",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/bacardi-apple-27.jpg",
    "price": 52000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "bacardi-limon-28",
    "name": "BACARDI LIMON",
    "presentation": "Unidad",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/bacardi-limon-28.jpg",
    "price": 48000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "bacardi-superior-carta-blanca-29",
    "name": "BACARDI SUPERIOR CARTA BLANCA",
    "presentation": "Unidad",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/bacardi-superior-carta-blanca-29.jpg",
    "price": 54000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "bahia-litgh-und-315",
    "name": "BAHIA LITGH UND",
    "presentation": "Unidad",
    "category": "cervezas",
    "imageUrl": "/assets/products/bahia-litgh-und-315.jpg",
    "price": 2500,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "baru-seltzer-235",
    "name": "BARU SELTZER",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/baru-seltzer-235.jpg",
    "price": 5000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "bbc-lata-und-32",
    "name": "BBC LATA UND",
    "presentation": "Lata",
    "category": "otros",
    "imageUrl": "/assets/products/bbc-lata-und-32.jpg",
    "price": 3500,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "becks-botella-und-33",
    "name": "BECKS BOTELLA UND",
    "presentation": "Botella",
    "category": "cervezas",
    "imageUrl": "/assets/products/becks-botella-und-33.jpg",
    "price": 2500,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "becks-lata-und-34",
    "name": "BECKS LATA UND",
    "presentation": "Lata",
    "category": "cervezas",
    "imageUrl": "/assets/products/becks-lata-und-34.jpg",
    "price": 2500,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "black-and-white-1-5-l-337",
    "name": "BLACK AND WHITE 1.5 L",
    "presentation": "Unidad",
    "category": "whisky",
    "imageUrl": "/assets/products/black-and-white-1-5-l-337.jpg",
    "price": 105000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "black-and-white-1000ml-35",
    "name": "BLACK AND WHITE 1000ML",
    "presentation": "1000 ml · Litro",
    "category": "whisky",
    "imageUrl": "/assets/products/black-and-white-1000ml-35.jpg",
    "price": 69000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "black-and-white-200-ml-36",
    "name": "BLACK AND WHITE 200 ML",
    "presentation": "Unidad",
    "category": "whisky",
    "imageUrl": "/assets/products/black-and-white-200-ml-36.jpg",
    "price": 20000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "black-and-white-375-ml-37",
    "name": "BLACK AND WHITE 375 ML",
    "presentation": "375 ml · Media",
    "category": "whisky",
    "imageUrl": "/assets/products/black-and-white-375-ml-37.jpg",
    "price": 32000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "budweiser-botella-und-249",
    "name": "BUDWEISER BOTELLA UND",
    "presentation": "Botella",
    "category": "cervezas",
    "imageUrl": "/assets/products/budweiser-botella-und-249.jpg",
    "price": 3000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "bush-lata-und-48",
    "name": "BUSH LATA UND",
    "presentation": "Lata",
    "category": "cervezas",
    "imageUrl": "/assets/products/bush-lata-und-48.jpg",
    "price": 2500,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "caldas-8-anos-375ml-327",
    "name": "CALDAS 8 AÑOS 375ML",
    "presentation": "375 ml · Media",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/caldas-8-anos-375ml-327.jpg",
    "price": 60000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "canada-dry-pet-400-239",
    "name": "CANADA DRY PET 400",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/canada-dry-pet-400-239.jpg",
    "price": 2500,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "chicharron-grande-165g-49",
    "name": "CHICHARRON GRANDE 165G",
    "presentation": "Unidad",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/chicharron-grande-165g-49.jpg",
    "price": 7000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "chiva-regal-12-anos-700-53",
    "name": "CHIVA REGAL 12 AÑOS 700",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/chiva-regal-12-anos-700-53.jpg",
    "price": 131000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "chiva-regal-extra-13-anos-375cc-58",
    "name": "CHIVA REGAL EXTRA 13 AÑOS 375CC",
    "presentation": "375 ml · Media",
    "category": "otros",
    "imageUrl": "/assets/products/chiva-regal-extra-13-anos-375cc-58.jpg",
    "price": 87500,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "chiva-regal-extra-13-anos-750cc-57",
    "name": "CHIVA REGAL EXTRA 13 AÑOS 750CC",
    "presentation": "750 ml",
    "category": "otros",
    "imageUrl": "/assets/products/chiva-regal-extra-13-anos-750cc-57.jpg",
    "price": 130000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "chiva-regal-extra-700cc-56",
    "name": "CHIVA REGAL EXTRA 700CC",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/chiva-regal-extra-700cc-56.jpg",
    "price": 145000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "club-colombia-doble-malta-und-61",
    "name": "CLUB COLOMBIA DOBLE MALTA UND",
    "presentation": "Unidad",
    "category": "cervezas",
    "imageUrl": "/assets/products/club-colombia-doble-malta-und-61.jpg",
    "price": 3000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "club-colombia-negra-lata-330-65",
    "name": "CLUB COLOMBIA NEGRA LATA 330",
    "presentation": "330 ml",
    "category": "cervezas",
    "imageUrl": "/assets/products/club-colombia-negra-lata-330-65.jpg",
    "price": 3500,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "club-colombia-roja-lata-66",
    "name": "CLUB COLOMBIA ROJA LATA",
    "presentation": "Lata",
    "category": "cervezas",
    "imageUrl": "/assets/products/club-colombia-roja-lata-66.jpg",
    "price": 3500,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "combo-master-ltro-six-becks-236",
    "name": "COMBO MASTER LTRO + SIX BECKS",
    "presentation": "Unidad",
    "category": "cervezas",
    "imageUrl": "/assets/products/combo-master-ltro-six-becks-236.jpg",
    "price": 197000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "condones-hawaii-72",
    "name": "CONDONES HAWAII",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/condones-hawaii-72.jpg",
    "price": 3000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "corona-tropical-75",
    "name": "CORONA TROPICAL",
    "presentation": "Unidad",
    "category": "cervezas",
    "imageUrl": "/assets/products/corona-tropical-75.jpg",
    "price": 7000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "costena-bacana-lata-santa-ana-356",
    "name": "COSTEÑA BACANA LATA SANTA ANA",
    "presentation": "Lata",
    "category": "cervezas",
    "imageUrl": "/assets/products/costena-bacana-lata-santa-ana-356.png",
    "price": 15000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "costena-lata-330ml-und-366",
    "name": "COSTEÑA LATA 330Ml UND",
    "presentation": "330 ml",
    "category": "cervezas",
    "imageUrl": "/assets/products/costena-lata-330ml-und-366.png",
    "price": 3500,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "costena-roja-330-x-30-336",
    "name": "COSTEÑA ROJA 330 X 30",
    "presentation": "330 ml",
    "category": "cervezas",
    "imageUrl": "/assets/products/costena-roja-330-x-30-336.png",
    "price": 63000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "cuates-lata-357",
    "name": "CUATES LATA",
    "presentation": "Lata",
    "category": "otros",
    "imageUrl": "/assets/products/cuates-lata-357.jpg",
    "price": 5000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "cuates-lata-grande-371",
    "name": "CUATES LATA GRANDE",
    "presentation": "Lata",
    "category": "otros",
    "imageUrl": "/assets/products/cuates-lata-grande-371.jpg",
    "price": 7000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "domicilio-237",
    "name": "Domicilio",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/domicilio-237.jpg",
    "price": 10000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "don-julio-reserva-70-700-ml-290",
    "name": "DON JULIO RESERVA 70 700 ML",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/don-julio-reserva-70-700-ml-290.png",
    "price": 856500,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "don-julio-tequila-blanco-700ml-287",
    "name": "DON JULIO TEQUILA BLANCO 700ML",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/don-julio-tequila-blanco-700ml-287.png",
    "price": 275000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "dorito-43g-82",
    "name": "DORITO 43G",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/dorito-43g-82.jpg",
    "price": 3000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "dorito-megaqueso-180g-83",
    "name": "DORITO MEGAQUESO 180G",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/dorito-megaqueso-180g-83.jpg",
    "price": 8000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "escencia-vuse-87",
    "name": "ESCENCIA VUSE",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/escencia-vuse-87.jpg",
    "price": 13000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "famous-grous-89",
    "name": "FAMOUS GROUS",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/famous-grous-89.jpg",
    "price": 56000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "full-ready-91",
    "name": "FULL READY",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/full-ready-91.jpg",
    "price": 15000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "gaseosa-postobon-1-5-92",
    "name": "gaseosa postobon 1.5",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/gaseosa-postobon-1-5-92.jpg",
    "price": 4500,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "gaseosa-postobon-2lt-234",
    "name": "GASEOSA POSTOBON 2LT",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/gaseosa-postobon-2lt-234.jpg",
    "price": 6000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "hatsu-te-95",
    "name": "HATSU TE",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/hatsu-te-95.jpg",
    "price": 3500,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "heineken-330ml-und-97",
    "name": "HEINEKEN 330ML UND",
    "presentation": "330 ml",
    "category": "cervezas",
    "imageUrl": "/assets/products/heineken-330ml-und-97.jpg",
    "price": 5000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "hidratante-inn-99",
    "name": "HIDRATANTE INN",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/hidratante-inn-99.jpg",
    "price": 2000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "hidratante-inn-200",
    "name": "HIDRATANTE INN",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/hidratante-inn-200.jpg",
    "price": 24000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "hidratao-324",
    "name": "HIDRATAO",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/hidratao-324.jpg",
    "price": 7000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "hidrolite-und-358",
    "name": "HIDROLITE UND",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/hidrolite-und-358.jpg",
    "price": 5000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "jack-daniel-honey-750-101",
    "name": "JACK DANIEL HONEY 750",
    "presentation": "750 ml",
    "category": "whisky",
    "imageUrl": "/assets/products/jack-daniel-honey-750-101.jpg",
    "price": 127000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "jack-daniels-50cc-102",
    "name": "JACK DANIELS 50CC",
    "presentation": "Unidad",
    "category": "whisky",
    "imageUrl": "/assets/products/jack-daniels-50cc-102.jpg",
    "price": 15000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "jack-daniels-750-etiqueta-negra-260",
    "name": "JACK DANIELS 750 ETIQUETA NEGRA",
    "presentation": "750 ml",
    "category": "whisky",
    "imageUrl": "/assets/products/jack-daniels-750-etiqueta-negra-260.jpg",
    "price": 130000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "jaguer-317",
    "name": "JAGUER",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/jaguer-317.jpg",
    "price": 130000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "jhonny-walker-blue-lebel-700ml-284",
    "name": "JHONNY WALKER BLUE LEBEL 700ML",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/jhonny-walker-blue-lebel-700ml-284.jpg",
    "price": 850000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "jose-cuervo-750-103",
    "name": "JOSE CUERVO 750",
    "presentation": "750 ml",
    "category": "otros",
    "imageUrl": "/assets/products/jose-cuervo-750-103.jpg",
    "price": 90000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "jp-chenet-coctel-229",
    "name": "JP CHENET COCTEL",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/jp-chenet-coctel-229.jpg",
    "price": 11000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "jp-chenet-vino-espumoso-238",
    "name": "JP CHENET VINO ESPUMOSO",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/jp-chenet-vino-espumoso-238.jpg",
    "price": 60000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "jp-chennet-coctel-x-24-rosado-291",
    "name": "JP CHENNET COCTEL X 24 ROSADO",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/jp-chennet-coctel-x-24-rosado-291.jpg",
    "price": 216000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "jp-reserva-merlot-cavernet-265",
    "name": "JP RESERVA MERLOT CAVERNET",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/jp-reserva-merlot-cavernet-265.jpg",
    "price": 70000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "jugo-hit-226",
    "name": "JUGO HIT",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/jugo-hit-226.jpg",
    "price": 3000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "jugos-354",
    "name": "JUGOS",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/jugos-354.jpg",
    "price": 3000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "kaufman-325",
    "name": "KAUFMAN",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/kaufman-325.jpg",
    "price": 2500,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "kola-roman-1-5-370",
    "name": "KOLA ROMAN 1.5",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/kola-roman-1-5-370.jpg",
    "price": 5000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "kola-roman-pet-400-und-105",
    "name": "KOLA ROMAN PET 400 UND",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/kola-roman-pet-400-und-105.jpg",
    "price": 3000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "kola-roman-pet400-201",
    "name": "KOLA ROMAN PET400",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/kola-roman-pet400-201.jpg",
    "price": 18000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "licor-anisado-canita-375-106",
    "name": "LICOR ANISADO CAÑITA 375",
    "presentation": "375 ml · Media",
    "category": "otros",
    "imageUrl": "/assets/products/licor-anisado-canita-375-106.jpg",
    "price": 11000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "licor-anisado-canita-750-107",
    "name": "LICOR ANISADO CAÑITA 750",
    "presentation": "750 ml",
    "category": "otros",
    "imageUrl": "/assets/products/licor-anisado-canita-750-107.jpg",
    "price": 19000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "licor-de-ron-medellin-375-378",
    "name": "LICOR DE RON MEDELLIN 375",
    "presentation": "375 ml · Media",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/licor-de-ron-medellin-375-378.jpg",
    "price": 27000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "ll-46",
    "name": "ll",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/ll-46.jpg",
    "price": 2500,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "macallan-18-anos-750-ml-285",
    "name": "MACALLAN 18 AÑOS 750 ML",
    "presentation": "750 ml",
    "category": "otros",
    "imageUrl": "/assets/products/macallan-18-anos-750-ml-285.jpg",
    "price": 844000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "macallan-triple-cask-12-anos-112",
    "name": "MACALLAN TRIPLE CASK 12 AÑOS",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/macallan-triple-cask-12-anos-112.jpg",
    "price": 250000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "maizena-113",
    "name": "MAIZENA",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/maizena-113.jpg",
    "price": 1000,
    "stock": -4,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "manimoto-salado-114",
    "name": "MANIMOTO SALADO",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/manimoto-salado-114.jpg",
    "price": 2000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "margarita-ondulada-105-g-115",
    "name": "MARGARITA ONDULADA 105 G",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/margarita-ondulada-105-g-115.jpg",
    "price": 6000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "medelli-8-anos-375-269",
    "name": "MEDELLI 8 AÑOS 375",
    "presentation": "375 ml · Media",
    "category": "otros",
    "imageUrl": "/assets/products/medelli-8-anos-375-269.jpg",
    "price": 43000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "medellin-12-anos-750-116",
    "name": "MEDELLIN 12 AÑOS 750",
    "presentation": "750 ml",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/medellin-12-anos-750-116.jpg",
    "price": 79000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "medellin-3-anos-garrafa-119",
    "name": "MEDELLIN 3 AÑOS GARRAFA",
    "presentation": "Garrafa",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/medellin-3-anos-garrafa-119.jpg",
    "price": 130000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "medellin-5-anos-375-267",
    "name": "MEDELLIN 5 AÑOS 375",
    "presentation": "375 ml · Media",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/medellin-5-anos-375-267.jpg",
    "price": 37900,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "medellin-8-anos-750-121",
    "name": "MEDELLIN 8 AÑOS 750",
    "presentation": "750 ml",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/medellin-8-anos-750-121.jpg",
    "price": 75000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "medellin-dorado-750-268",
    "name": "MEDELLIN DORADO 750",
    "presentation": "750 ml",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/medellin-dorado-750-268.jpg",
    "price": 49500,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "michelob-ultra-348",
    "name": "MICHELOB ULTRA",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/michelob-ultra-348.jpg",
    "price": 5000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "mikes-lata-und-228",
    "name": "MIKES LATA UND",
    "presentation": "Lata",
    "category": "otros",
    "imageUrl": "/assets/products/mikes-lata-und-228.jpg",
    "price": 7000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "monster-green-lata-123",
    "name": "MONSTER GREEN LATA",
    "presentation": "Lata",
    "category": "otros",
    "imageUrl": "/assets/products/monster-green-lata-123.jpg",
    "price": 7000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "nativa-x-30-botella-350",
    "name": "NATIVA X 30 BOTELLA",
    "presentation": "Botella",
    "category": "cervezas",
    "imageUrl": "/assets/products/nativa-x-30-botella-350.jpg",
    "price": 50000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "old-parr-18-anos-750-125",
    "name": "OLD PARR 18 AÑOS 750",
    "presentation": "750 ml",
    "category": "whisky",
    "imageUrl": "/assets/products/old-parr-18-anos-750-125.jpg",
    "price": 375000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "old-parr-superior-286",
    "name": "OLD PARR SUPERIOR",
    "presentation": "Unidad",
    "category": "whisky",
    "imageUrl": "/assets/products/old-parr-superior-286.webp",
    "price": 370000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "passport-1000-129",
    "name": "PASSPORT 1000",
    "presentation": "1000 ml · Litro",
    "category": "otros",
    "imageUrl": "/assets/products/passport-1000-129.jpg",
    "price": 65000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "passport-500-131",
    "name": "PASSPORT 500",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/passport-500-131.jpg",
    "price": 32000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "passport-700-132",
    "name": "PASSPORT 700",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/passport-700-132.jpg",
    "price": 58000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "pet-400-manzana-pepsi-gral-133",
    "name": "pet 400 manzana/pepsi GRAL",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/pet-400-manzana-pepsi-gral-133.jpg",
    "price": 2500,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "pina-colada-yoniky-134",
    "name": "PIÑA COLADA YONIKY",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/pina-colada-yoniky-134.jpg",
    "price": 47000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "platanito-135g-grande-374",
    "name": "PLATANITO 135G (GRANDE)",
    "presentation": "Lata",
    "category": "otros",
    "imageUrl": "/assets/products/platanito-135g-grande-374.jpg",
    "price": 10000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "platanito-28g-pequeno-373",
    "name": "PLATANITO 28G (PEQUEÑO)",
    "presentation": "Lata",
    "category": "otros",
    "imageUrl": "/assets/products/platanito-28g-pequeno-373.jpg",
    "price": 3000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "poker-330-x-30-botella-223",
    "name": "POKER 330 X 30 BOTELLA",
    "presentation": "330 ml",
    "category": "cervezas",
    "imageUrl": "/assets/products/poker-330-x-30-botella-223.jpg",
    "price": 80000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "poker-x-24-269ml-308",
    "name": "POKER X 24 269ML",
    "presentation": "269 ml",
    "category": "cervezas",
    "imageUrl": "/assets/products/poker-x-24-269ml-308.jpg",
    "price": 58000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "pony-malta-330-lata-und-312",
    "name": "PONY MALTA 330 LATA UND",
    "presentation": "330 ml",
    "category": "otros",
    "imageUrl": "/assets/products/pony-malta-330-lata-und-312.jpg",
    "price": 3000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "pony-malta-botella-und-248",
    "name": "PONY MALTA BOTELLA UND",
    "presentation": "Botella",
    "category": "otros",
    "imageUrl": "/assets/products/pony-malta-botella-und-248.jpg",
    "price": 2500,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "quatro-1-5-lt-137",
    "name": "QUATRO 1.5 LT",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/quatro-1-5-lt-137.jpg",
    "price": 5000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "quatro-p400-138",
    "name": "QUATRO P400",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/quatro-p400-138.jpg",
    "price": 2500,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "reds-lata-269ml-375",
    "name": "REDS LATA 269ML",
    "presentation": "269 ml",
    "category": "otros",
    "imageUrl": "/assets/products/reds-lata-269ml-375.jpg",
    "price": 2500,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "ron-cana-anejo-375-140",
    "name": "RON CAÑA AÑEJO 375",
    "presentation": "375 ml · Media",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/ron-cana-anejo-375-140.jpg",
    "price": 20000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "ron-cana-anejo-750-141",
    "name": "RON CAÑA AÑEJO 750",
    "presentation": "750 ml",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/ron-cana-anejo-750-141.jpg",
    "price": 35000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "ron-medellin-5-anos-750-257",
    "name": "RON MEDELLIN 5 AÑOS 750",
    "presentation": "750 ml",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/ron-medellin-5-anos-750-257.jpg",
    "price": 63000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "ron-santero-anejo-375-142",
    "name": "RON SANTERO AÑEJO 375",
    "presentation": "375 ml · Media",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/ron-santero-anejo-375-142.jpg",
    "price": 22000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "ron-santero-anejo-750-143",
    "name": "RON SANTERO AÑEJO 750",
    "presentation": "750 ml",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/ron-santero-anejo-750-143.jpg",
    "price": 37000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "ron-viejo-de-caldas-8-anos-carta-blanca-147",
    "name": "RON VIEJO DE CALDAS 8 AÑOS CARTA BLANCA",
    "presentation": "Unidad",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/ron-viejo-de-caldas-8-anos-carta-blanca-147.jpg",
    "price": 89300,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "ron-viejo-de-caldas-litro-272",
    "name": "RON VIEJO DE CALDAS LITRO",
    "presentation": "1000 ml · Litro",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/ron-viejo-de-caldas-litro-272.jpg",
    "price": 78000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "rotman-economico-389",
    "name": "ROTMAN ECONOMICO",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/rotman-economico-389.jpg",
    "price": 6000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "sal-de-frutas-lua-148",
    "name": "SAL DE FRUTAS LUA",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/sal-de-frutas-lua-148.jpg",
    "price": 3500,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "sello-dorado-150",
    "name": "SELLO DORADO",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/sello-dorado-150.jpg",
    "price": 265000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "sello-rojo-375-ml-259",
    "name": "SELLO ROJO 375 ML",
    "presentation": "375 ml · Media",
    "category": "otros",
    "imageUrl": "/assets/products/sello-rojo-375-ml-259.jpg",
    "price": 43000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "smirnoff-750-ml-lulo-155",
    "name": "SMIRNOFF 750 ML LULO",
    "presentation": "750 ml",
    "category": "cervezas",
    "imageUrl": "/assets/products/smirnoff-750-ml-lulo-155.jpg",
    "price": 52000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "smirnoff-blue-blue-258",
    "name": "SMIRNOFF BLUE BLUE",
    "presentation": "Unidad",
    "category": "cervezas",
    "imageUrl": "/assets/products/smirnoff-blue-blue-258.jpg",
    "price": 7000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "smirnoff-lulo-375-158",
    "name": "SMIRNOFF LULO 375",
    "presentation": "375 ml · Media",
    "category": "cervezas",
    "imageUrl": "/assets/products/smirnoff-lulo-375-158.jpg",
    "price": 29000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "smirnoff-lulo-litro-tetra-244",
    "name": "SMIRNOff LULO LITRO TETRA",
    "presentation": "1000 ml · Litro",
    "category": "cervezas",
    "imageUrl": "/assets/products/smirnoff-lulo-litro-tetra-244.jpg",
    "price": 55000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "smirnoff-red-lata-159",
    "name": "SMIRNOFF RED LATA",
    "presentation": "Lata",
    "category": "cervezas",
    "imageUrl": "/assets/products/smirnoff-red-lata-159.jpg",
    "price": 7500,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "smirnoof-red-vodka-700ml-160",
    "name": "SMIRNOOF RED VODKA 700ML",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/smirnoof-red-vodka-700ml-160.jpg",
    "price": 75000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "sol-330-und-163",
    "name": "SOL 330 UND",
    "presentation": "330 ml",
    "category": "otros",
    "imageUrl": "/assets/products/sol-330-und-163.jpg",
    "price": 2500,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "somethin-special-de-litro-164",
    "name": "SOMETHIN SPECIAL DE LITRO",
    "presentation": "1000 ml · Litro",
    "category": "otros",
    "imageUrl": "/assets/products/somethin-special-de-litro-164.jpg",
    "price": 93000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "something-special-750-165",
    "name": "SOMETHING SPECIAL 750",
    "presentation": "750 ml",
    "category": "otros",
    "imageUrl": "/assets/products/something-special-750-165.jpg",
    "price": 77000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "speed-max-166",
    "name": "SPEED MAX",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/speed-max-166.jpg",
    "price": 2500,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "sprite-400ml-167",
    "name": "SPRITE 400ML",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/sprite-400ml-167.jpg",
    "price": 2500,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "stella-lata-und-169",
    "name": "STELLA LATA UND",
    "presentation": "Lata",
    "category": "cervezas",
    "imageUrl": "/assets/products/stella-lata-und-169.jpg",
    "price": 4500,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "tequila-casador-reposao-750-170",
    "name": "TEQUILA CASADOR REPOSAO 750",
    "presentation": "750 ml",
    "category": "otros",
    "imageUrl": "/assets/products/tequila-casador-reposao-750-170.jpg",
    "price": 90000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "tequila-patron-reposao-50-cc-171",
    "name": "TEQUILA PATRON REPOSAO 50 CC",
    "presentation": "Unidad",
    "category": "aguardiente-ron",
    "imageUrl": "/assets/products/tequila-patron-reposao-50-cc-171.jpg",
    "price": 28000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "the-glenlivet-founders-172",
    "name": "THE GLENLIVET FOUNDERS",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/the-glenlivet-founders-172.jpg",
    "price": 160000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "today-173",
    "name": "TODAY",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/today-173.jpg",
    "price": 5000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "vapeador-vuse-176",
    "name": "VAPEADOR VUSE",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/vapeador-vuse-176.jpg",
    "price": 27000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "vino-embajador-cabernet-sauvignon-177",
    "name": "VINO EMBAJADOR CABERNET SAUVIGNON",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/vino-embajador-cabernet-sauvignon-177.jpg",
    "price": 27000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "vino-embajador-merlot-178",
    "name": "VINO EMBAJADOR MERLOT",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/vino-embajador-merlot-178.jpg",
    "price": 27000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "vino-embajador-vino-tinto-179",
    "name": "VINO EMBAJADOR VINO TINTO",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/vino-embajador-vino-tinto-179.jpg",
    "price": 27000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "vino-gato-negro-tinto-semi-sweet-263",
    "name": "VINO GATO NEGRO TINTO SEMI SWEET",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/vino-gato-negro-tinto-semi-sweet-263.jpg",
    "price": 49000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "vino-la-huerta-tinto-merlot-262",
    "name": "VINO LA HUERTA TINTO MERLOT",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/vino-la-huerta-tinto-merlot-262.jpg",
    "price": 50000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "vino-merlot-gatop-negro-180",
    "name": "VINO MERLOT GATOP NEGRO",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/vino-merlot-gatop-negro-180.jpg",
    "price": 38000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "vino-san-pedro-gato-negro-264",
    "name": "VINO SAN PEDRO GATO NEGRO",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/vino-san-pedro-gato-negro-264.jpg",
    "price": 51000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "vino-tinto-rosaleda-261",
    "name": "VINO TINTO ROSALEDA",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/vino-tinto-rosaleda-261.jpg",
    "price": 36000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "vitafer-l-gold-181",
    "name": "VITAFER-L GOLD",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/vitafer-l-gold-181.jpg",
    "price": 35000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "vodka-absolut-1000-ml-182",
    "name": "VODKA ABSOLUT 1000 ML",
    "presentation": "1000 ml · Litro",
    "category": "otros",
    "imageUrl": "/assets/products/vodka-absolut-1000-ml-182.jpg",
    "price": 97000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "vodka-absolut-700-ml-183",
    "name": "VODKA ABSOLUT 700 ML",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/vodka-absolut-700-ml-183.jpg",
    "price": 75000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  },
  {
    "id": "votl-energizante-256",
    "name": "VOTL ENERGIZANTE",
    "presentation": "Unidad",
    "category": "otros",
    "imageUrl": "/assets/products/votl-energizante-256.jpg",
    "price": 3000,
    "stock": 0,
    "min_stock": 6,
    "reorder_qty": 12,
    "active": 1,
    "sort_order": 250
  }
];

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

const SECURITY_HEADERS = {
  'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net https://cdnjs.cloudflare.com; worker-src 'self' blob:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https:; connect-src 'self' https://api.shipday.com https://api.cloudflare.com; frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self';",
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
};

function withSecurityHeaders(response) {
  if (!response) return response;
  const newHeaders = new Headers(response.headers);
  for (const [key, val] of Object.entries(SECURITY_HEADERS)) {
    if (!newHeaders.has(key)) {
      newHeaders.set(key, val);
    }
  }
  const status = response.status;
  const hasNoBody = status === 204 || status === 205 || status === 304;
  return new Response(hasNoBody ? null : response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: newHeaders,
  });
}

function jsonResponse(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      ...CORS_HEADERS,
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...SECURITY_HEADERS,
      ...extraHeaders,
    },
  });
}

// --- Rate Limiting para Login y Autenticación (5 intentos por 15 min) ---
const loginAttemptsMap = new Map();
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILED_ATTEMPTS = 5;

function getClientIp(request) {
  return (
    request.headers.get('cf-connecting-ip') ||
    request.headers.get('x-real-ip') ||
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    '127.0.0.1'
  );
}

async function checkLoginRateLimit(ip, env) {
  const now = Date.now();

  // 1. Check in-memory map
  const record = loginAttemptsMap.get(ip);
  if (record) {
    if (record.blockedUntil && now < record.blockedUntil) {
      return { allowed: false, remainingMs: record.blockedUntil - now };
    }
    if (now - record.firstAttempt > RATE_LIMIT_WINDOW_MS) {
      loginAttemptsMap.delete(ip);
    } else if (record.count >= MAX_FAILED_ATTEMPTS) {
      record.blockedUntil = now + RATE_LIMIT_WINDOW_MS;
      return { allowed: false, remainingMs: RATE_LIMIT_WINDOW_MS };
    }
  }

  // 2. Check D1 distributed store
  if (env && env.DB) {
    try {
      const row = await env.DB.prepare(
        'SELECT count, first_attempt, blocked_until FROM rate_limits WHERE key = ?'
      ).bind(`login:${ip}`).first();
      if (row) {
        if (row.blocked_until && now < row.blocked_until) {
          return { allowed: false, remainingMs: row.blocked_until - now };
        }
        if (now - row.first_attempt > RATE_LIMIT_WINDOW_MS) {
          await env.DB.prepare('DELETE FROM rate_limits WHERE key = ?').bind(`login:${ip}`).run();
        } else if (row.count >= MAX_FAILED_ATTEMPTS) {
          await env.DB.prepare(
            'UPDATE rate_limits SET blocked_until = ? WHERE key = ?'
          ).bind(now + RATE_LIMIT_WINDOW_MS, `login:${ip}`).run();
          return { allowed: false, remainingMs: RATE_LIMIT_WINDOW_MS };
        }
      }
    } catch {
      // Fallback a mapa en memoria si D1 no responde
    }
  }

  return { allowed: true };
}

async function recordFailedLogin(ip, env) {
  const now = Date.now();

  // 1. Update in-memory map
  let record = loginAttemptsMap.get(ip);
  if (!record || now - record.firstAttempt > RATE_LIMIT_WINDOW_MS) {
    record = { count: 1, firstAttempt: now, blockedUntil: 0 };
    loginAttemptsMap.set(ip, record);
  } else {
    record.count += 1;
    if (record.count >= MAX_FAILED_ATTEMPTS) {
      record.blockedUntil = now + RATE_LIMIT_WINDOW_MS;
    }
  }

  // 2. Update D1 distributed store
  if (env && env.DB) {
    try {
      const row = await env.DB.prepare(
        'SELECT count, first_attempt FROM rate_limits WHERE key = ?'
      ).bind(`login:${ip}`).first();

      if (!row || now - row.first_attempt > RATE_LIMIT_WINDOW_MS) {
        await env.DB.prepare(
          'INSERT OR REPLACE INTO rate_limits (key, count, first_attempt, blocked_until) VALUES (?, 1, ?, 0)'
        ).bind(`login:${ip}`, now).run();
      } else {
        const newCount = row.count + 1;
        const blockedUntil = newCount >= MAX_FAILED_ATTEMPTS ? now + RATE_LIMIT_WINDOW_MS : 0;
        await env.DB.prepare(
          'UPDATE rate_limits SET count = ?, blocked_until = ? WHERE key = ?'
        ).bind(newCount, blockedUntil, `login:${ip}`).run();
      }
    } catch {
      // Fallback silencioso si D1 no está configurado
    }
  }
}

async function resetLoginRateLimit(ip, env) {
  if (env && env.DB) {
    try {
      await env.DB.prepare('DELETE FROM rate_limits WHERE key = ?').bind(`login:${ip}`).run();
    } catch {}
  }
  loginAttemptsMap.delete(ip);
}

// --- Comparación en tiempo constante y utilidades de saneamiento ---
async function timingSafeEqualString(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const enc = new TextEncoder();
  const aBuf = enc.encode(a);
  const bBuf = enc.encode(b);
  const hashA = new Uint8Array(await crypto.subtle.digest('SHA-256', aBuf));
  const hashB = new Uint8Array(await crypto.subtle.digest('SHA-256', bBuf));

  if (crypto?.subtle?.timingSafeEqual) {
    try {
      return crypto.subtle.timingSafeEqual(hashA, hashB);
    } catch {}
  }
  if (crypto?.timingSafeEqual) {
    try {
      return crypto.timingSafeEqual(hashA, hashB);
    } catch {}
  }
  let diff = 0;
  for (let i = 0; i < hashA.length; i++) {
    diff |= hashA[i] ^ hashB[i];
  }
  return diff === 0;
}

function sanitizeRedirectPath(target, fallback = '/admin.html') {
  if (!target || typeof target !== 'string') return fallback;
  const trimmed = target.trim().replace(/[\r\n\t]/g, '');
  if (
    !trimmed.startsWith('/') ||
    trimmed.startsWith('//') ||
    trimmed.startsWith('/\\') ||
    trimmed.includes(':') ||
    trimmed.includes('\\')
  ) {
    return fallback;
  }
  if (!/^\/[a-zA-Z0-9_\-\./?=&%#]*$/.test(trimmed)) {
    return fallback;
  }
  return trimmed;
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// --- Firma y Verificación HMAC-SHA256 con Roles ---
async function signToken(username, role = 'admin', env) {
  const secret = (env && env.TOKEN_SECRET) || '';
  const exp = Date.now() + 7 * 24 * 60 * 60 * 1000;
  const payload = `${username}:${role}:${exp}`;
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sigBuf = await crypto.subtle.sign('HMAC', key, enc.encode(payload));
  const sigHex = Array.from(new Uint8Array(sigBuf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
  return btoa(`${payload}:${sigHex}`);
}

async function verifyRawToken(token, env) {
  if (!token) return null;
  const secret = (env && env.TOKEN_SECRET) || '';
  if (!secret) return null;
  try {
    const decoded = atob(token);
    const parts = decoded.split(':');
    let username, role, expStr, sigHex, payload;
    if (parts.length === 3) {
      // Legacy format: username:exp:sigHex
      [username, expStr, sigHex] = parts;
      role = (username === 'cajero' || username === CASHIER_USER) ? 'cajero' : 'admin';
      payload = `${username}:${expStr}`;
    } else if (parts.length === 4) {
      // Role format: username:role:exp:sigHex
      [username, role, expStr, sigHex] = parts;
      payload = `${username}:${role}:${expStr}`;
    } else {
      return null;
    }

    if (!username || !expStr || !sigHex) return null;
    if (Date.now() > Number(expStr)) return null;

    const enc = new TextEncoder();
    const key = await crypto.subtle.importKey(
      'raw',
      enc.encode(secret),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['sign']
    );
    const sigBuf = await crypto.subtle.sign('HMAC', key, enc.encode(payload));
    const expectedHex = Array.from(new Uint8Array(sigBuf))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');

    const expectedBytes = enc.encode(expectedHex);
    const sigBytes = enc.encode(sigHex);
    if (expectedBytes.byteLength !== sigBytes.byteLength) return null;

    let isMatch = false;
    if (crypto?.subtle?.timingSafeEqual) {
      try {
        isMatch = crypto.subtle.timingSafeEqual(expectedBytes, sigBytes);
      } catch {}
    }
    if (!isMatch && crypto?.timingSafeEqual) {
      try {
        isMatch = crypto.timingSafeEqual(expectedBytes, sigBytes);
      } catch {}
    }
    if (!isMatch) {
      let diff = 0;
      for (let i = 0; i < expectedBytes.length; i++) {
        diff |= expectedBytes[i] ^ sigBytes[i];
      }
      isMatch = diff === 0;
    }
    if (!isMatch) return null;
    return { username, role: role || (username === 'cajero' ? 'cajero' : 'admin') };
  } catch {
    return null;
  }
}

function getCookieValue(request, name) {
  const cookieHeader = request.headers.get('Cookie') || '';
  const parts = cookieHeader.split(';');
  for (const part of parts) {
    const [k, ...v] = part.trim().split('=');
    if (k === name) return decodeURIComponent(v.join('='));
  }
  return '';
}

async function verifySession(request, env) {
  // 1. Verificar Cookie HttpOnly (prioritario)
  const cookieToken = getCookieValue(request, COOKIE_NAME);
  if (cookieToken) {
    const user = await verifyRawToken(cookieToken, env);
    if (user) return user;
  }
  // 2. Fallback a cabecera Authorization: Bearer
  const authHeader = request.headers.get('Authorization') || '';
  const bearerToken = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (bearerToken) {
    return await verifyRawToken(bearerToken, env);
  }
  return null;
}


// --- Pantalla de Login Renderizada en Servidor (Nadie sin sesión ve el código del Admin/POS) ---
function renderServerLoginPage(redirectTo = '/admin.html', errorMsg = '', customStatus = null) {
  const html = `<!DOCTYPE html>
<html lang="es-CO">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Acceso Administrativo · Mucadele Licores</title>
  <meta name="robots" content="noindex, nofollow">
  <link rel="icon" type="image/x-icon" href="/favicon.ico">
  <link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32.png">
  <link rel="apple-touch-icon" sizes="192x192" href="/assets/favicon-192.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet">
  <style>
    :root {
      --bg: #FFFFFF;
      --surface: #F5F5F7;
      --border: #E5E5EA;
      --text: #111111;
      --muted: #52525B;
      --action: #034d27;
      --action-active: #02361b;
      --font: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100dvh;
      display: grid;
      place-items: center;
      padding: 1.25rem;
      background: var(--surface);
      color: var(--text);
      font-family: var(--font);
      -webkit-font-smoothing: antialiased;
    }
    .login-card {
      background: var(--bg);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 2rem 1.75rem;
      width: 100%;
      max-width: 400px;
    }
    .badge {
      display: inline-block;
      background: var(--text);
      color: var(--bg);
      font-size: 0.74rem;
      font-weight: 800;
      padding: 0.25rem 0.55rem;
      border-radius: 6px;
      letter-spacing: 0.04em;
      margin-bottom: 0.6rem;
    }
    h1 {
      margin: 0 0 0.35rem 0;
      font-size: 1.35rem;
      font-weight: 800;
    }
    p.sub {
      margin: 0 0 1.35rem 0;
      color: var(--muted);
      font-size: 0.9rem;
      line-height: 1.45;
    }
    form {
      display: grid;
      gap: 0.95rem;
    }
    label {
      display: block;
      font-size: 0.84rem;
      font-weight: 700;
      margin-bottom: 0.35rem;
    }
    input[type="text"],
    input[type="password"] {
      width: 100%;
      height: 46px;
      padding: 0 0.9rem;
      border-radius: 10px;
      border: 1.5px solid var(--border);
      font-family: var(--font);
      font-size: 1rem;
      color: var(--text);
      background: var(--bg);
    }
    input:focus {
      outline: none;
      border-color: var(--text);
    }
    .error-banner {
      background: #FEE2E2;
      border: 1px solid #FECACA;
      color: #991B1B;
      padding: 0.65rem 0.85rem;
      border-radius: 10px;
      font-size: 0.86rem;
      font-weight: 700;
    }
    button.submit-btn {
      height: 48px;
      border: none;
      border-radius: 10px;
      background: var(--action);
      color: #fff;
      font-family: var(--font);
      font-size: 0.98rem;
      font-weight: 800;
      cursor: pointer;
      margin-top: 0.25rem;
    }
    .pass-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.35rem;
    }
    .pass-head label { margin: 0; }
    .toggle-btn {
      background: none;
      border: none;
      color: var(--action);
      font-family: var(--font);
      font-size: 0.8rem;
      font-weight: 700;
      cursor: pointer;
      padding: 0;
    }
  </style>
</head>
<body>
  <main class="login-card">
    <div style="text-align:center;margin-bottom:1.5rem;">
      <img src="/assets/logo-mucadele-transparente.png" alt="Mücadele Licores" style="height:62px;width:auto;object-fit:contain;margin-bottom:0.75rem;display:inline-block;">
      <br>
      <span class="badge">ACCESO RESTRINGIDO</span>
      <p class="sub" style="margin:0.5rem 0 0 0;">Consola de Administración y Punto de Venta (POS)</p>
    </div>
    ${errorMsg ? `<div class="error-banner" role="alert">${escapeHtml(errorMsg)}</div>` : ''}
    <form method="POST" action="/api/login">
      <input type="hidden" name="redirect" value="${escapeHtml(sanitizeRedirectPath(redirectTo, '/admin.html'))}">
      <div>
        <label for="username">Usuario</label>
        <input
          type="text"
          id="username"
          name="username"
          autocomplete="username"
          required
          autofocus
        >
      </div>
      <div>
        <div class="pass-head">
          <label for="current-password">Contraseña</label>
          <button type="button" class="toggle-btn" onclick="const p=document.getElementById('current-password');const s=p.type==='password';p.type=s?'text':'password';this.textContent=s?'Ocultar':'Mostrar';">Mostrar</button>
        </div>
        <input
          type="password"
          id="current-password"
          name="password"
          autocomplete="current-password"
          required
        >
      </div>
      <button type="submit" class="submit-btn">Iniciar sesión</button>
    </form>
  </main>
</body>
</html>`;

  const status = customStatus || (errorMsg ? 401 : 200);
  return new Response(html, {
    status,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store, no-cache, must-revalidate',
      ...SECURITY_HEADERS,
    },
  });
}


function formatBogotaDateAndTime(offsetMinutes = 35) {
  const now = new Date(Date.now() + offsetMinutes * 60 * 1000);
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Bogota',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
  const parts = Object.fromEntries(formatter.formatToParts(now).map((p) => [p.type, p.value]));
  const normalizedHour = parts.hour === '24' ? '00' : parts.hour;
  return {
    date: `${parts.year}-${parts.month}-${parts.day}`,
    time: `${normalizedHour}:${parts.minute}:${parts.second}`,
  };
}

function getBogotaNowTimestamp() {
  const { date, time } = formatBogotaDateAndTime(0);
  return `${date} ${time}`;
}

let phase1SchemaReady = false;
async function ensurePhase1Schema(env) {
  if (phase1SchemaReady || !env || !env.DB) return;
  try {
    await env.DB.prepare(
      `CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY,
        username TEXT NOT NULL UNIQUE,
        password_hash TEXT NOT NULL,
        role TEXT NOT NULL CHECK (role IN ('admin','vendedor')),
        active INTEGER NOT NULL DEFAULT 1,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        created_by TEXT,
        last_login_at TEXT
      )`
    ).run();

    await env.DB.prepare(
      `CREATE TABLE IF NOT EXISTS store_settings (
        id INTEGER PRIMARY KEY CHECK (id = 1),
        store_name TEXT NOT NULL DEFAULT 'Mucadele Licores',
        store_address TEXT NOT NULL DEFAULT 'Calle 11 # 24-36, Comuna 3, Santa Marta',
        store_phone TEXT NOT NULL DEFAULT '+573015153867',
        nequi_number TEXT DEFAULT '301 515 3867',
        daviplata_number TEXT DEFAULT '301 515 3867',
        bank_account_info TEXT DEFAULT '',
        dian_enabled INTEGER NOT NULL DEFAULT 0,
        shipday_enabled INTEGER NOT NULL DEFAULT 1,
        require_open_shift INTEGER NOT NULL DEFAULT 1,
        updated_at TEXT DEFAULT CURRENT_TIMESTAMP
      )`
    ).run();

    await env.DB.prepare(
      `INSERT OR IGNORE INTO store_settings (
        id, store_name, store_address, store_phone, nequi_number, daviplata_number, bank_account_info, dian_enabled, shipday_enabled, require_open_shift
      ) VALUES (1, 'Mucadele Licores', 'Calle 11 # 24-36, Comuna 3, Santa Marta', '+573015153867', '301 515 3867', '301 515 3867', '', 0, 1, 1)`
    ).run();

    try {
      await env.DB.prepare('ALTER TABLE orders ADD COLUMN shift_id INTEGER').run();
    } catch {}
    try {
      await env.DB.prepare("ALTER TABLE products ADD COLUMN barcode TEXT DEFAULT ''").run();
    } catch {}
    try {
      await env.DB.prepare('ALTER TABLE products ADD COLUMN cost_price REAL DEFAULT 0').run();
    } catch {}
    try {
      await env.DB.prepare("ALTER TABLE products ADD COLUMN kit_items_json TEXT DEFAULT ''").run();
    } catch {}
    try {
      await env.DB.prepare("ALTER TABLE orders ADD COLUMN driver_cash_status TEXT DEFAULT 'na'").run();
    } catch {}
    try {
      await env.DB.prepare('ALTER TABLE orders ADD COLUMN driver_settled_at TEXT').run();
    } catch {}

    await env.DB.prepare(
      `CREATE TABLE IF NOT EXISTS inventory_movements (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        product_id TEXT NOT NULL,
        product_name TEXT NOT NULL,
        movement_type TEXT NOT NULL,
        quantity_delta INTEGER NOT NULL,
        previous_stock INTEGER DEFAULT 0,
        new_stock INTEGER DEFAULT 0,
        unit_cost REAL DEFAULT 0,
        reference TEXT DEFAULT '',
        created_by TEXT DEFAULT 'sistema',
        created_at TEXT NOT NULL
      )`
    ).run();

    phase1SchemaReady = true;
  } catch (err) {
    console.error('ensurePhase1Schema warning:', err);
  }
}

function parseKitItems(raw) {
  if (!raw) return [];
  try {
    const arr = typeof raw === 'string' ? JSON.parse(raw) : raw;
    if (!Array.isArray(arr)) return [];
    return arr
      .filter((x) => x && typeof x.product_id === 'string' && x.product_id.trim() && Number(x.qty) > 0)
      .map((x) => ({
        product_id: x.product_id.trim(),
        name: String(x.name || x.product_id).trim(),
        qty: Math.max(1, Math.round(Number(x.qty) || 1)),
      }));
  } catch {
    return [];
  }
}

async function recordInventoryMovements(env, entries = []) {
  if (!env || !env.DB || !Array.isArray(entries) || entries.length === 0) return;
  try {
    await ensurePhase1Schema(env);
    const nowStr = getBogotaNowTimestamp();
    const stmts = entries.map((e) =>
      env.DB.prepare(
        `INSERT INTO inventory_movements (
          product_id, product_name, movement_type, quantity_delta, previous_stock, new_stock, unit_cost, reference, created_by, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      ).bind(
        String(e.product_id || ''),
        String(e.product_name || ''),
        String(e.movement_type || 'ajuste_manual'),
        Math.round(Number(e.quantity_delta) || 0),
        Math.round(Number(e.previous_stock) || 0),
        Math.round(Number(e.new_stock) || 0),
        Number(e.unit_cost) || 0,
        String(e.reference || ''),
        String(e.created_by || 'sistema'),
        e.created_at || nowStr
      )
    );
    for (let i = 0; i < stmts.length; i += 40) {
      await env.DB.batch(stmts.slice(i, i + 40));
    }
  } catch (err) {
    console.error('Error registrando movimientos en Kardex:', err);
  }
}

async function getStoreSettings(env) {
  const defaults = {
    store_name: 'Mucadele Licores',
    store_address: STORE_CONFIG.address,
    store_phone: STORE_CONFIG.phoneNumber,
    nequi_number: '301 515 3867',
    daviplata_number: '301 515 3867',
    bank_account_info: '',
    dian_enabled: 0,
    shipday_enabled: 1,
    require_open_shift: 1,
  };
  if (!env || !env.DB) return defaults;
  await ensurePhase1Schema(env);
  try {
    const row = await env.DB.prepare('SELECT * FROM store_settings WHERE id = 1').first();
    if (!row) return defaults;
    return {
      ...defaults,
      ...row,
      dian_enabled: Number(row.dian_enabled ?? 0),
      shipday_enabled: Number(row.shipday_enabled ?? 1),
      require_open_shift: Number(row.require_open_shift ?? 1),
    };
  } catch {
    return defaults;
  }
}

function bytesToBase64(bytes) {
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}

function base64ToBytes(b64) {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function hashPasswordPBKDF2(password, iterations = 100000) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(password), { name: 'PBKDF2' }, false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt, iterations, hash: 'SHA-256' },
    key,
    256
  );
  return `pbkdf2-sha256$${iterations}$${bytesToBase64(salt)}$${bytesToBase64(new Uint8Array(bits))}`;
}

async function verifyPasswordPBKDF2(password, storedHash) {
  try {
    const parts = String(storedHash || '').split('$');
    if (parts.length !== 4 || parts[0] !== 'pbkdf2-sha256') return false;
    const iterations = Number(parts[1]);
    if (!iterations || iterations < 1000 || iterations > 1000000) return false;
    const salt = base64ToBytes(parts[2]);
    const expected = base64ToBytes(parts[3]);
    const enc = new TextEncoder();
    const key = await crypto.subtle.importKey('raw', enc.encode(password), { name: 'PBKDF2' }, false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits(
      { name: 'PBKDF2', salt, iterations, hash: 'SHA-256' },
      key,
      expected.length * 8
    );
    const derived = new Uint8Array(bits);
    if (derived.length !== expected.length) return false;
    let diff = 0;
    for (let i = 0; i < derived.length; i++) diff |= derived[i] ^ expected[i];
    return diff === 0;
  } catch {
    return false;
  }
}

async function authenticateCredentials(username, password, env) {
  if (!username || !password) return null;
  const expectedAdminUser = (env && env.ADMIN_USER) || ADMIN_USER;
  const expectedAdminPass = (env && env.ADMIN_PASS) || '';
  const expectedCashierUser = (env && env.CASHIER_USER) || CASHIER_USER;
  const expectedCashierPass = (env && env.CASHIER_PASS) || DEFAULT_CASHIER_PASS;

  if (username === expectedAdminUser && expectedAdminPass && (await timingSafeEqualString(password, expectedAdminPass))) {
    return { user: expectedAdminUser, role: 'admin' };
  }
  if (username === expectedCashierUser && (await timingSafeEqualString(password, expectedCashierPass))) {
    return { user: expectedCashierUser, role: 'cajero' };
  }

  if (env && env.DB) {
    await ensurePhase1Schema(env);
    try {
      const dbUser = await env.DB.prepare(
        'SELECT id, username, password_hash, role, active FROM users WHERE LOWER(username) = LOWER(?) AND active = 1 LIMIT 1'
      ).bind(username).first();
      if (dbUser && (await verifyPasswordPBKDF2(password, dbUser.password_hash))) {
        const nowStr = getBogotaNowTimestamp();
        await env.DB.prepare('UPDATE users SET last_login_at = ? WHERE id = ?').bind(nowStr, dbUser.id).run();
        return {
          user: dbUser.username,
          role: dbUser.role === 'admin' ? 'admin' : 'cajero',
        };
      }
    } catch (err) {
      console.error('Error autenticando usuario D1:', err);
    }
  }
  return null;
}

function normalizeColombianPhone(rawPhone) {
  const digits = String(rawPhone || '').replace(/\D+/g, '');
  if (!digits) return '+573015153867';
  if (digits.startsWith('57') && digits.length >= 12) {
    return `+${digits}`;
  }
  return `+57${digits.slice(-10)}`;
}

function getShipdayHeaders(env) {
  const apiKey = (env && env.SHIPDAY_API_KEY) || '';
  return {
    Authorization: `Basic ${apiKey}`,
    Accept: 'application/json',
    'Content-Type': 'application/json',
  };
}

// --- Login Form Handler (/api/login y /api/logout) ---
async function handleServerLogin(request, env) {
  if (request.method !== 'POST') {
    return Response.redirect(new URL('/admin.html', request.url).toString(), 303);
  }

  const clientIp = getClientIp(request);

  let username = '';
  let password = '';
  let redirectTo = '/admin.html';
  let isJsonRequest = false;

  const contentType = request.headers.get('Content-Type') || '';
  if (contentType.includes('application/json')) {
    isJsonRequest = true;
    const body = await request.json().catch(() => ({}));
    username = String(body.username || '').trim();
    password = String(body.password || '').trim();
    redirectTo = String(body.redirect || '/admin.html');
  } else {
    const formData = await request.formData().catch(() => null);
    if (formData) {
      username = String(formData.get('username') || '').trim();
      password = String(formData.get('password') || '').trim();
      redirectTo = String(formData.get('redirect') || '/admin.html');
    }
  }

  const safeRedirect = sanitizeRedirectPath(redirectTo, '/admin.html');
  const matched = await authenticateCredentials(username, password, env);
  const authUser = matched ? matched.user : null;
  const authRole = matched ? matched.role : null;

  if (authUser && authRole) {
    await resetLoginRateLimit(clientIp, env);
    const token = await signToken(authUser, authRole, env);
    let targetRedirect = safeRedirect;
    if (authRole === 'cajero') {
      if (targetRedirect.includes('admin') || targetRedirect === '/' || !targetRedirect) {
        targetRedirect = '/pos.html';
      }
    }
    const cookieStr = `${COOKIE_NAME}=${encodeURIComponent(token)}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=604800`;
    if (isJsonRequest || request.headers.get('Accept')?.includes('application/json')) {
      return jsonResponse(
        { ok: true, user: authUser, role: authRole, token, redirect: targetRedirect },
        200,
        {
          'Set-Cookie': cookieStr,
          Location: targetRedirect,
        }
      );
    }
    return new Response(null, {
      status: 303,
      headers: {
        Location: targetRedirect,
        'Set-Cookie': cookieStr,
        'Cache-Control': 'no-store',
      },
    });
  }

  const rateLimit = await checkLoginRateLimit(clientIp, env);
  if (!rateLimit.allowed) {
    const errorMsg = 'Demasiados intentos de inicio de sesión. Intente nuevamente en 15 minutos.';
    return jsonResponse({ ok: false, error: errorMsg }, 429, { 'Retry-After': '900' });
  }

  await recordFailedLogin(clientIp, env);
  const errorMsg = 'Usuario o contraseña incorrectos.';
  if (isJsonRequest || request.headers.get('Accept')?.includes('application/json')) {
    return jsonResponse({ ok: false, error: errorMsg }, 401);
  }
  return renderServerLoginPage(safeRedirect, errorMsg, 401);
}

function handleServerLogout(request) {
  const url = new URL(request.url);
  const nextParam = url.searchParams.get('next');
  const safeNext = sanitizeRedirectPath(nextParam, '/admin.html');
  return new Response(null, {
    status: 303,
    headers: {
      Location: safeNext,
      'Set-Cookie': `${COOKIE_NAME}=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0`,
      'Cache-Control': 'no-store',
    },
  });
}

// --- JSON Auth Handler (/api/auth) ---
async function handleAuth(request, env) {
  if (request.method === 'GET') {
    const user = await verifySession(request, env);
    if (!user) return jsonResponse({ ok: false, error: 'Sesión no válida o expirada' }, 401);
    const username = typeof user === 'string' ? user : user.username;
    const role = typeof user === 'string' ? (user === 'cajero' ? 'cajero' : 'admin') : (user.role || 'admin');
    return jsonResponse({ ok: true, user: username, role });
  }

  if (request.method === 'POST') {
    const clientIp = getClientIp(request);

    let body = {};
    try {
      body = await request.json();
    } catch {
      return jsonResponse({ ok: false, error: 'Solicitud inválida' }, 400);
    }
    const username = String(body.username || '').trim();
    const password = String(body.password || '').trim();

    const matched = await authenticateCredentials(username, password, env);
    const authUser = matched ? matched.user : null;
    const authRole = matched ? matched.role : null;

    if (authUser && authRole) {
      await resetLoginRateLimit(clientIp, env);
      const token = await signToken(authUser, authRole, env);
      const cookieStr = `${COOKIE_NAME}=${encodeURIComponent(token)}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=604800`;
      return jsonResponse(
        { ok: true, user: authUser, role: authRole, token, redirect: authRole === 'cajero' ? '/pos.html' : '/admin.html' },
        200,
        { 'Set-Cookie': cookieStr }
      );
    }

    const rateLimit = await checkLoginRateLimit(clientIp, env);
    if (!rateLimit.allowed) {
      return jsonResponse(
        { ok: false, error: 'Demasiados intentos de inicio de sesión. Intente nuevamente en 15 minutos.' },
        429,
        { 'Retry-After': '900' }
      );
    }

    await recordFailedLogin(clientIp, env);
    return jsonResponse({ ok: false, error: 'Usuario o contraseña incorrectos.' }, 401);
  }

  return jsonResponse({ ok: false, error: 'Method Not Allowed' }, 405);
}


// --- Catalog Handler (/api/catalog) ---
async function handleCatalog(request, env) {
  const url = new URL(request.url);
  const showAll = url.searchParams.get('all') === '1';
  const sessionUser = await verifySession(request, env);

  // Si pide todos los productos (incluidos los ocultos), exigir sesión
  if (showAll && !sessionUser) {
    return jsonResponse({ ok: false, error: 'No autorizado.' }, 401);
  }

  if (env && env.DB) {
    await ensurePhase1Schema(env);
    try {
      const allRes = await env.DB.prepare(
        `SELECT p.*, s.name AS supplier_name, s.phone AS supplier_phone
         FROM products p
         LEFT JOIN suppliers s ON p.supplier_id = s.id
         ORDER BY p.sort_order ASC, p.name ASC`
      ).all();
      const rawResults = allRes.results || [];
      if (Array.isArray(rawResults)) {
        const baseMap = new Map(rawResults.map((r) => [r.id, r]));
        const mapped = rawResults
          .filter((p) => showAll || Number(p.active ?? 1) === 1)
          .map((p) => {
            const kitItems = parseKitItems(p.kit_items_json);
            const isKit = kitItems.length > 0;
            let effectiveStock = Number(p.stock ?? 0);
            let effectiveCost = Math.max(0, Number(p.cost_price ?? 0));

            if (isKit) {
              let minComboStock = Infinity;
              let kitCostSum = 0;
              for (const comp of kitItems) {
                const compProd = baseMap.get(comp.product_id);
                const compStock = compProd ? Math.max(0, Number(compProd.stock ?? 0)) : 0;
                const compCost = compProd ? Math.max(0, Number(compProd.cost_price ?? 0)) : 0;
                minComboStock = Math.min(minComboStock, Math.floor(compStock / comp.qty));
                kitCostSum += comp.qty * compCost;
              }
              effectiveStock = Number.isFinite(minComboStock) ? Math.max(0, minComboStock) : 0;
              if (effectiveCost === 0 && kitCostSum > 0) effectiveCost = Math.round(kitCostSum);
            }

            const itemOut = {
              id: p.id,
              name: p.name,
              presentation: p.presentation,
              category: p.category,
              imageUrl: p.imageUrl,
              price: Number(p.price),
              stock: effectiveStock,
              raw_stock: Number(p.stock ?? 0),
              min_stock: Number(p.min_stock ?? 6),
              reorder_qty: Number(p.reorder_qty ?? 12),
              barcode: String(p.barcode || '').trim(),
              is_kit: isKit,
              kit_items: kitItems,
              supplier_id: p.supplier_id ? Number(p.supplier_id) : null,
              supplier_name: p.supplier_name || 'Sin proveedor asignado',
              supplier_phone: p.supplier_phone || '',
              active: Number(p.active ?? 1) === 1,
              sort_order: effectiveStock > 0 ? Math.min(20, Number(p.sort_order ?? 100)) : Math.max(80, Number(p.sort_order ?? 100)),
            };
            if (sessionUser) {
              itemOut.cost_price = effectiveCost;
            }
            return itemOut;
          });

        mapped.sort((a, b) => a.sort_order - b.sort_order || a.name.localeCompare(b.name, 'es'));

        return jsonResponse({
          ok: true,
          source: 'd1',
          products: mapped,
        });
      }
    } catch (err) {
      console.error('Error handleCatalog D1:', err);
    }
  }

  const list = showAll ? DEFAULT_CATALOG : DEFAULT_CATALOG.filter((p) => p.active === 1);
  return jsonResponse({
    ok: true,
    source: 'fallback',
    products: list.map((p) => ({
      ...p,
      min_stock: 6,
      reorder_qty: 12,
      supplier_id: null,
      supplier_name: 'Sin proveedor',
      active: Boolean(p.active),
    })),
  });
}

// --- Auto-generador de Pedido Programado a Proveedor cuando Stock <= Min_Stock ---
async function checkAndTriggerAutoReorder(env, productIds = []) {
  if (!env || !env.DB || !Array.isArray(productIds) || productIds.length === 0) return [];
  const generatedPOs = [];
  try {
    // Obtener órdenes de compra activas ('enviada') para no duplicar pedidos del mismo producto
    const activePOsRes = await env.DB.prepare(
      "SELECT items_json FROM purchase_orders WHERE status = 'enviada'"
    ).all();
    const pendingProductIds = new Set();
    for (const row of activePOsRes.results || []) {
      try {
        const parsed = JSON.parse(row.items_json || '[]');
        for (const it of parsed) {
          if (it.id) pendingProductIds.add(it.id);
        }
      } catch {}
    }

    for (const pid of productIds) {
      if (!pid || pendingProductIds.has(pid)) continue;
      const prod = await env.DB.prepare(
        `SELECT p.*, s.name AS supplier_name, s.phone AS supplier_phone
         FROM products p
         LEFT JOIN suppliers s ON p.supplier_id = s.id
         WHERE p.id = ?`
      )
        .bind(pid)
        .first();

      if (!prod) continue;
      const currentStock = Number(prod.stock ?? 0);
      const minStock = Number(prod.min_stock ?? 6);
      const reorderQty = Math.max(1, Number(prod.reorder_qty ?? 12));

      if (currentStock <= minStock) {
        const poNumber = `OC-AUTO-${Date.now().toString().slice(-6)}`;
        const supplierId = prod.supplier_id ? Number(prod.supplier_id) : null;
        const supplierName = prod.supplier_name || 'Proveedor General';
        const supplierPhone = prod.supplier_phone || '+573015153867';
        const itemsPayload = [
          {
            id: prod.id,
            name: prod.name,
            presentation: prod.presentation,
            current_stock: currentStock,
            min_stock: minStock,
            qty: reorderQty,
          },
        ];

        await env.DB.prepare(
          `INSERT INTO purchase_orders (po_number, supplier_id, supplier_name, supplier_phone, items_json, total_units, status)
           VALUES (?, ?, ?, ?, ?, ?, 'enviada')`
        )
          .bind(
            poNumber,
            supplierId,
            supplierName,
            supplierPhone,
            JSON.stringify(itemsPayload),
            reorderQty
          )
          .run();

        pendingProductIds.add(pid);
        generatedPOs.push({
          poNumber,
          productName: prod.name,
          supplierName,
          qty: reorderQty,
        });
      }
    }
  } catch {}
  return generatedPOs;
}

// --- Admin Products CRUD (/api/admin/products) ---
async function handleAdminProducts(request, env) {
  const user = await verifySession(request, env);
  if (!user) return jsonResponse({ ok: false, error: 'No autorizado.' }, 401);
  if (!isAdminUser(user)) {
    return jsonResponse({ ok: false, error: 'Acceso denegado: El usuario cajero solo tiene permisos para vender y no puede manipular inventarios ni modificar precios.' }, 403);
  }
  if (!env || !env.DB) return jsonResponse({ ok: false, error: 'Base de datos D1 no vinculada.' }, 500);

  const url = new URL(request.url);

  if (request.method === 'DELETE') {
    const id = (url.searchParams.get('id') || '').trim();
    if (!id) return jsonResponse({ ok: false, error: 'Falta el ID del producto a eliminar.' }, 400);
    await env.DB.prepare('DELETE FROM products WHERE id = ?').bind(id).run();
    return jsonResponse({ ok: true, deletedId: id });
  }

  let body = {};
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'Cuerpo JSON inválido.' }, 400);
  }

  if (request.method === 'PATCH') {
    await ensurePhase1Schema(env);
    const id = String(body.id || '').trim();
    if (!id) return jsonResponse({ ok: false, error: 'Falta ID del producto.' }, 400);

    const existing = await env.DB.prepare('SELECT * FROM products WHERE id = ?').bind(id).first();
    if (!existing) return jsonResponse({ ok: false, error: 'Producto no encontrado.' }, 404);

    const prevStock = Number(existing.stock ?? 0);
    const newStock = body.stock !== undefined ? Math.max(0, Number(body.stock) || 0) : prevStock;
    const newPrice = body.price !== undefined ? Math.max(0, Number(body.price) || 0) : existing.price;
    const newCostPrice = body.cost_price !== undefined ? Math.max(0, Number(body.cost_price) || 0) : Number(existing.cost_price ?? 0);
    const newBarcode = body.barcode !== undefined ? String(body.barcode || '').trim() : String(existing.barcode || '');
    const newKitJson =
      body.kit_items !== undefined
        ? (parseKitItems(body.kit_items).length > 0 ? JSON.stringify(parseKitItems(body.kit_items)) : '')
        : String(existing.kit_items_json || '');
    const newMinStock =
      body.min_stock !== undefined ? Math.max(0, Number(body.min_stock) || 0) : Number(existing.min_stock ?? 6);
    const newReorderQty =
      body.reorder_qty !== undefined ? Math.max(1, Number(body.reorder_qty) || 12) : Number(existing.reorder_qty ?? 12);
    const newSupplierId =
      body.supplier_id !== undefined
        ? body.supplier_id
          ? Number(body.supplier_id)
          : null
        : existing.supplier_id;
    const newActive = body.active !== undefined ? (body.active ? 1 : 0) : existing.active;

    await env.DB.prepare(
      'UPDATE products SET stock = ?, price = ?, cost_price = ?, barcode = ?, kit_items_json = ?, min_stock = ?, reorder_qty = ?, supplier_id = ?, active = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?'
    )
      .bind(newStock, newPrice, newCostPrice, newBarcode, newKitJson, newMinStock, newReorderQty, newSupplierId, newActive, id)
      .run();

    if (newStock !== prevStock) {
      await recordInventoryMovements(env, [
        {
          product_id: id,
          product_name: existing.name,
          movement_type: 'ajuste_manual',
          quantity_delta: newStock - prevStock,
          previous_stock: prevStock,
          new_stock: newStock,
          unit_cost: newCostPrice,
          reference: 'Ajuste directo en Inventario Admin',
          created_by: user.username || 'admin',
        },
      ]);
    }

    const autoPOs = await checkAndTriggerAutoReorder(env, [id]);

    const updatedRow = await env.DB.prepare(
      `SELECT p.*, s.name AS supplier_name, s.phone AS supplier_phone
       FROM products p
       LEFT JOIN suppliers s ON p.supplier_id = s.id
       WHERE p.id = ?`
    )
      .bind(id)
      .first();

    const parsedKit = parseKitItems(updatedRow.kit_items_json);
    return jsonResponse({
      ok: true,
      autoGeneratedPOs: autoPOs,
      product: {
        ...updatedRow,
        stock: Number(updatedRow.stock),
        price: Number(updatedRow.price),
        cost_price: Number(updatedRow.cost_price ?? 0),
        barcode: String(updatedRow.barcode || ''),
        is_kit: parsedKit.length > 0,
        kit_items: parsedKit,
        min_stock: Number(updatedRow.min_stock ?? 6),
        reorder_qty: Number(updatedRow.reorder_qty ?? 12),
        supplier_id: updatedRow.supplier_id ? Number(updatedRow.supplier_id) : null,
        supplier_name: updatedRow.supplier_name || 'Sin proveedor asignado',
        supplier_phone: updatedRow.supplier_phone || '',
        active: Boolean(updatedRow.active),
      },
    });
  }

  if (request.method === 'POST' || request.method === 'PUT') {
    await ensurePhase1Schema(env);
    const name = String(body.name || '').trim();
    const presentation = String(body.presentation || 'Unidad').trim();
    const category = String(body.category || 'otros').trim();
    const imageUrl =
      String(body.imageUrl || '').trim() ||
      'https://olimpica.vteximg.com.br/arquivos/ids/2492092/5000281003160_cd5cdf6c25ec4403ad9ca386feedb1cd.webp';
    const price = Math.max(0, Number(body.price) || 0);
    const costPrice = Math.max(0, Number(body.cost_price) || 0);
    const barcode = String(body.barcode || '').trim();
    const kitItems = parseKitItems(body.kit_items);
    const kitItemsJson = kitItems.length > 0 ? JSON.stringify(kitItems) : '';
    const stock = Math.max(0, Number(body.stock ?? 20));
    const minStock = Math.max(0, Number(body.min_stock ?? 6));
    const reorderQty = Math.max(1, Number(body.reorder_qty ?? 12));
    const supplierId = body.supplier_id ? Number(body.supplier_id) : null;
    const active = body.active === false ? 0 : 1;
    const sortOrder = Number(body.sort_order ?? 50);

    if (!name || price <= 0) {
      return jsonResponse({ ok: false, error: 'Nombre y precio mayor a $0 son obligatorios.' }, 400);
    }

    const slug =
      String(body.id || '')
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9-]+/g, '-')
        .replace(/^-|-$/g, '') ||
      `${name
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')}-${Date.now().toString().slice(-4)}`;

    const prevRow = await env.DB.prepare('SELECT stock FROM products WHERE id = ?').bind(slug).first();
    const prevStock = prevRow ? Number(prevRow.stock ?? 0) : 0;

    await env.DB.prepare(
      `INSERT INTO products (id, name, presentation, category, imageUrl, price, cost_price, barcode, kit_items_json, stock, min_stock, reorder_qty, supplier_id, active, sort_order, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
       ON CONFLICT(id) DO UPDATE SET
         name = excluded.name,
         presentation = excluded.presentation,
         category = excluded.category,
         imageUrl = excluded.imageUrl,
         price = excluded.price,
         cost_price = excluded.cost_price,
         barcode = excluded.barcode,
         kit_items_json = excluded.kit_items_json,
         stock = excluded.stock,
         min_stock = excluded.min_stock,
         reorder_qty = excluded.reorder_qty,
         supplier_id = excluded.supplier_id,
         active = excluded.active,
         sort_order = excluded.sort_order,
         updated_at = CURRENT_TIMESTAMP`
    )
      .bind(slug, name, presentation, category, imageUrl, price, costPrice, barcode, kitItemsJson, stock, minStock, reorderQty, supplierId, active, sortOrder)
      .run();

    if ((!prevRow && stock > 0 && kitItems.length === 0) || (prevRow && stock !== prevStock && kitItems.length === 0)) {
      await recordInventoryMovements(env, [
        {
          product_id: slug,
          product_name: name,
          movement_type: 'ajuste_manual',
          quantity_delta: stock - prevStock,
          previous_stock: prevStock,
          new_stock: stock,
          unit_cost: costPrice,
          reference: prevRow ? 'Edición de ficha de producto' : 'Stock inicial de producto nuevo',
          created_by: user.username || 'admin',
        },
      ]);
    }

    if (kitItems.length === 0) {
      await checkAndTriggerAutoReorder(env, [slug]);
    }

    return jsonResponse({
      ok: true,
      product: {
        id: slug,
        name,
        presentation,
        category,
        imageUrl,
        price,
        cost_price: costPrice,
        barcode,
        is_kit: kitItems.length > 0,
        kit_items: kitItems,
        stock,
        min_stock: minStock,
        reorder_qty: reorderQty,
        supplier_id: supplierId,
        active: Boolean(active),
        sort_order: sortOrder,
      },
    });
  }

  return jsonResponse({ ok: false, error: 'Method Not Allowed' }, 405);
}

// --- Admin Suppliers & Programmed Reorders (/api/admin/suppliers & /api/admin/purchase-orders) ---
async function handleAdminSuppliers(request, env) {
  const user = await verifySession(request, env);
  if (!user) return jsonResponse({ ok: false, error: 'No autorizado.' }, 401);
  if (!isAdminUser(user)) {
    return jsonResponse({ ok: false, error: 'Acceso denegado: Solo el administrador puede gestionar proveedores.' }, 403);
  }
  if (!env || !env.DB) return jsonResponse({ ok: false, error: 'Base de datos D1 no vinculada.' }, 500);

  const url = new URL(request.url);

  if (request.method === 'GET') {
    const supRes = await env.DB.prepare('SELECT * FROM suppliers ORDER BY id ASC').all();
    const poRes = await env.DB.prepare('SELECT * FROM purchase_orders ORDER BY id DESC LIMIT 40').all();
    const lowRes = await env.DB.prepare(
      `SELECT p.*, s.name AS supplier_name, s.phone AS supplier_phone, s.contact_name AS supplier_contact
       FROM products p
       LEFT JOIN suppliers s ON p.supplier_id = s.id
       WHERE p.stock <= p.min_stock
       ORDER BY p.stock ASC`
    ).all();

    return jsonResponse({
      ok: true,
      suppliers: supRes.results || [],
      purchaseOrders: (poRes.results || []).map((po) => ({
        ...po,
        items: JSON.parse(po.items_json || '[]'),
      })),
      lowStockProducts: lowRes.results || [],
    });
  }

  if (request.method === 'DELETE') {
    const id = Number(url.searchParams.get('id'));
    if (!id) return jsonResponse({ ok: false, error: 'Falta ID del proveedor.' }, 400);
    await env.DB.prepare('UPDATE products SET supplier_id = NULL WHERE supplier_id = ?').bind(id).run();
    await env.DB.prepare('DELETE FROM suppliers WHERE id = ?').bind(id).run();
    return jsonResponse({ ok: true, deletedId: id });
  }

  let body = {};
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'JSON inválido.' }, 400);
  }

  if (request.method === 'POST' || request.method === 'PUT') {
    const id = body.id ? Number(body.id) : null;
    const name = String(body.name || '').trim();
    const contactName = String(body.contact_name || '').trim();
    const phone = normalizeColombianPhone(body.phone || '3015153867');
    const email = String(body.email || '').trim();
    const deliveryDays = String(body.delivery_days || 'Lunes a Sábado').trim();

    if (!name || !body.phone) {
      return jsonResponse({ ok: false, error: 'Nombre de la distribuidora y WhatsApp son obligatorios.' }, 400);
    }

    if (id) {
      await env.DB.prepare(
        'UPDATE suppliers SET name = ?, contact_name = ?, phone = ?, email = ?, delivery_days = ? WHERE id = ?'
      )
        .bind(name, contactName, phone, email, deliveryDays, id)
        .run();
      return jsonResponse({ ok: true, supplier: { id, name, contact_name: contactName, phone, email, delivery_days: deliveryDays } });
    } else {
      const res = await env.DB.prepare(
        'INSERT INTO suppliers (name, contact_name, phone, email, delivery_days) VALUES (?, ?, ?, ?, ?)'
      )
        .bind(name, contactName, phone, email, deliveryDays)
        .run();
      return jsonResponse({
        ok: true,
        supplier: {
          id: res.meta?.last_row_id,
          name,
          contact_name: contactName,
          phone,
          email,
          delivery_days: deliveryDays,
        },
      });
    }
  }

  return jsonResponse({ ok: false, error: 'Method Not Allowed' }, 405);
}

async function handleAdminPurchaseOrders(request, env) {
  const user = await verifySession(request, env);
  if (!user) return jsonResponse({ ok: false, error: 'No autorizado.' }, 401);
  if (!isAdminUser(user)) {
    return jsonResponse({ ok: false, error: 'Acceso denegado: Solo el administrador puede recibir y gestionar órdenes de compra.' }, 403);
  }
  if (!env || !env.DB) return jsonResponse({ ok: false, error: 'Base de datos D1 no vinculada.' }, 500);

  if (request.method !== 'POST') {
    return jsonResponse({ ok: false, error: 'Method Not Allowed' }, 405);
  }

  let body = {};
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'JSON inválido.' }, 400);
  }

  const action = String(body.action || 'create');

  if (action === 'receive') {
    const poId = Number(body.id);
    if (!poId) return jsonResponse({ ok: false, error: 'Falta ID de la orden de compra.' }, 400);

    const po = await env.DB.prepare('SELECT * FROM purchase_orders WHERE id = ?').bind(poId).first();
    if (!po) return jsonResponse({ ok: false, error: 'Orden de compra no encontrada.' }, 404);
    if (po.status === 'recibida') {
      return jsonResponse({ ok: false, error: 'Esta orden de compra ya fue ingresada al inventario.' }, 400);
    }

    const items = JSON.parse(po.items_json || '[]');
    const kardexEntries = [];
    for (const item of items) {
      const qty = Math.max(0, Number(item.qty) || 0);
      if (item.id && qty > 0) {
        const cur = await env.DB.prepare('SELECT name, stock, cost_price FROM products WHERE id = ?').bind(item.id).first();
        const prevStock = cur ? Number(cur.stock ?? 0) : 0;
        await env.DB.prepare(
          'UPDATE products SET stock = stock + ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?'
        )
          .bind(qty, item.id)
          .run();
        kardexEntries.push({
          product_id: item.id,
          product_name: cur?.name || item.name || item.id,
          movement_type: 'recepcion_oc',
          quantity_delta: qty,
          previous_stock: prevStock,
          new_stock: prevStock + qty,
          unit_cost: Number(cur?.cost_price ?? 0),
          reference: `Recepción Orden #${po.po_number}`,
          created_by: user.username || 'admin',
        });
      }
    }

    await env.DB.prepare(
      'UPDATE purchase_orders SET status = \'recibida\', received_at = ? WHERE id = ?'
    )
      .bind(getBogotaNowTimestamp(), poId)
      .run();

    await recordInventoryMovements(env, kardexEntries);

    return jsonResponse({ ok: true, receivedId: poId, itemsAdded: items.length });
  }

  // Crear Orden de Compra (Manual o por Lote de Stock Mínimo)
  const supplierId = body.supplier_id ? Number(body.supplier_id) : null;
  let supplierName = String(body.supplier_name || 'Proveedor General').trim();
  let supplierPhone = normalizeColombianPhone(body.supplier_phone || '3015153867');

  if (supplierId) {
    const sup = await env.DB.prepare('SELECT * FROM suppliers WHERE id = ?').bind(supplierId).first();
    if (sup) {
      supplierName = sup.name;
      supplierPhone = sup.phone;
    }
  }

  const items = Array.isArray(body.items) ? body.items : [];
  if (items.length === 0) {
    return jsonResponse({ ok: false, error: 'Seleccione al menos un producto para pedir al proveedor.' }, 400);
  }

  const totalUnits = items.reduce((acc, i) => acc + (Number(i.qty) || 0), 0);
  const poNumber = `OC-${Date.now().toString().slice(-6)}`;

  await env.DB.prepare(
    `INSERT INTO purchase_orders (po_number, supplier_id, supplier_name, supplier_phone, items_json, total_units, status)
     VALUES (?, ?, ?, ?, ?, ?, 'enviada')`
  )
    .bind(poNumber, supplierId, supplierName, supplierPhone, JSON.stringify(items), totalUnits)
    .run();

  const lines = items.map((i) => `• *${i.qty} uds* de ${i.name} (${i.presentation || ''})`).join('\n');
  const waText = `Hola *${supplierName}*, te comparto la Orden de Reabastecimiento *#${poNumber}* de *Mucadele Licores* (Calle 11 # 24-36, Santa Marta):\n\n${lines}\n\nTotal unidades: *${totalUnits}*. Quedamos atentos a confirmación de despacho.`;
  const cleanPhone = supplierPhone.replace(/\D/g, '');
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(waText)}`;

  return jsonResponse({
    ok: true,
    poNumber,
    supplierName,
    supplierPhone,
    totalUnits,
    whatsappUrl,
  });
}

// --- Admin Carriers / Domiciliarios (/api/admin/carriers) ---
async function handleAdminCarriers(request, env) {
  const user = await verifySession(request, env);
  if (!user) return jsonResponse({ ok: false, error: 'No autorizado.' }, 401);
  if (request.method !== 'GET' && !isAdminUser(user)) {
    return jsonResponse({ ok: false, error: 'Solo el superadmin puede modificar domiciliarios.' }, 403);
  }

  const shipdayHeaders = getShipdayHeaders(env);
  const url = new URL(request.url);

  if (request.method === 'GET') {
    let shipdayCarriers = [];
    try {
      const resp = await fetch(`${SHIPDAY_API_URL}/carriers`, { headers: shipdayHeaders });
      if (resp.ok) {
        shipdayCarriers = await resp.json();
      }
    } catch {}

    let dbCarriers = [];
    if (env && env.DB) {
      try {
        const res = await env.DB.prepare('SELECT * FROM carriers ORDER BY is_default DESC, name ASC').all();
        dbCarriers = res.results || [];
      } catch {}
    }

    const defaultCarrierRow = dbCarriers.find((c) => Number(c.is_default) === 1);
    const defaultCarrierId = defaultCarrierRow ? Number(defaultCarrierRow.id) : FALLBACK_CARRIER_ID;

    const mergedMap = new Map();
    for (const c of shipdayCarriers) {
      mergedMap.set(Number(c.id), {
        id: Number(c.id),
        name: c.name,
        phone: c.phoneNumber || '',
        email: c.email || '',
        isActive: Boolean(c.isActive),
        isOnShift: Boolean(c.isOnShift),
        isDefault: Number(c.id) === defaultCarrierId,
        source: 'shipday',
      });
    }
    for (const dbC of dbCarriers) {
      const numId = Number(dbC.id);
      if (!mergedMap.has(numId)) {
        mergedMap.set(numId, {
          id: numId,
          name: dbC.name,
          phone: dbC.phone,
          email: dbC.email || '',
          isActive: Boolean(dbC.active),
          isOnShift: false,
          isDefault: numId === defaultCarrierId,
          source: 'local',
        });
      } else {
        const existing = mergedMap.get(numId);
        existing.isDefault = numId === defaultCarrierId;
        if (!existing.email && dbC.email) existing.email = dbC.email;
      }
    }

    return jsonResponse({
      ok: true,
      defaultCarrierId,
      carriers: Array.from(mergedMap.values()),
    });
  }

  if (request.method === 'DELETE') {
    const carrierId = (url.searchParams.get('id') || '').trim();
    if (!carrierId) return jsonResponse({ ok: false, error: 'Falta ID del domiciliario.' }, 400);

    try {
      await fetch(`${SHIPDAY_API_URL}/carriers/${encodeURIComponent(carrierId)}`, {
        method: 'DELETE',
        headers: shipdayHeaders,
      });
    } catch {}

    if (env && env.DB) {
      await env.DB.prepare('DELETE FROM carriers WHERE id = ?').bind(Number(carrierId)).run();
    }
    return jsonResponse({ ok: true, deletedId: Number(carrierId) });
  }

  let body = {};
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'JSON inválido.' }, 400);
  }

  if (request.method === 'PUT' || body.action === 'set_default') {
    const carrierId = Number(body.carrierId);
    const carrierName = String(body.name || 'Domiciliario').trim();
    const carrierPhone = normalizeColombianPhone(body.phone || '3015153867');
    if (!carrierId) return jsonResponse({ ok: false, error: 'Falta carrierId.' }, 400);

    if (env && env.DB) {
      await env.DB.prepare('UPDATE carriers SET is_default = 0').run();
      await env.DB.prepare(
        `INSERT INTO carriers (id, name, phone, is_default, active)
         VALUES (?, ?, ?, 1, 1)
         ON CONFLICT(id) DO UPDATE SET is_default = 1, active = 1`
      )
        .bind(carrierId, carrierName, carrierPhone)
        .run();
    }
    return jsonResponse({ ok: true, defaultCarrierId: carrierId });
  }

  if (request.method === 'POST') {
    const name = String(body.name || '').trim();
    const rawPhone = String(body.phone || '').trim();
    const phone = normalizeColombianPhone(rawPhone);
    const email =
      String(body.email || '').trim() ||
      `${name.toLowerCase().replace(/[^a-z0-9]/g, '') || 'motorizado'}${Date.now().toString().slice(-3)}@mucadele.com.co`;
    const isDefault = body.isDefault ? 1 : 0;

    if (!name || !rawPhone) {
      return jsonResponse({ ok: false, error: 'Nombre y celular del domiciliario son obligatorios.' }, 400);
    }

    let createdId = null;
    let shipdayError = null;

    try {
      const createResp = await fetch(`${SHIPDAY_API_URL}/carriers`, {
        method: 'POST',
        headers: shipdayHeaders,
        body: JSON.stringify({
          name,
          phoneNumber: phone,
          email,
        }),
      });
      const createData = await createResp.json().catch(() => ({}));
      if (createResp.ok && createData.id) {
        createdId = Number(createData.id);
      } else {
        shipdayError = createData.message || createData.error || `HTTP ${createResp.status}`;
      }
    } catch (e) {
      shipdayError = e.message;
    }

    if (!createdId) {
      try {
        const listResp = await fetch(`${SHIPDAY_API_URL}/carriers`, { headers: shipdayHeaders });
        if (listResp.ok) {
          const all = await listResp.json();
          const digits = phone.replace(/\D/g, '').slice(-10);
          const found = all.find(
            (c) =>
              String(c.phoneNumber || '').replace(/\D/g, '').endsWith(digits) ||
              String(c.email || '').toLowerCase() === email.toLowerCase()
          );
          if (found) createdId = Number(found.id);
        }
      } catch {}
    }

    if (!createdId) {
      createdId = Number(Date.now().toString().slice(-6));
    }

    if (env && env.DB) {
      if (isDefault) {
        await env.DB.prepare('UPDATE carriers SET is_default = 0').run();
      }
      await env.DB.prepare(
        `INSERT INTO carriers (id, name, phone, email, is_default, active)
         VALUES (?, ?, ?, ?, ?, 1)
         ON CONFLICT(id) DO UPDATE SET
           name = excluded.name,
           phone = excluded.phone,
           email = excluded.email,
           is_default = CASE WHEN excluded.is_default = 1 THEN 1 ELSE carriers.is_default END,
           active = 1`
      )
        .bind(createdId, name, phone, email, isDefault)
        .run();
    }

    return jsonResponse({
      ok: true,
      carrier: {
        id: createdId,
        name,
        phone,
        email,
        isDefault: Boolean(isDefault),
      },
      shipdaySynced: !shipdayError,
      shipdayNote: shipdayError || 'Registrado en Shipday correctamente.',
    });
  }

  return jsonResponse({ ok: false, error: 'Method Not Allowed' }, 405);
}

// --- Admin Customers & Credit Portfolio (/api/admin/customers) ---
async function handleAdminCustomers(request, env) {
  const user = await verifySession(request, env);
  if (!user) return jsonResponse({ ok: false, error: 'No autorizado.' }, 401);
  if (!isAdminUser(user)) {
    return jsonResponse({ ok: false, error: 'Acceso restringido al superadmin.' }, 403);
  }

  if (!env || !env.DB) {
    return jsonResponse({ ok: false, error: 'Base de datos D1 no disponible.' }, 500);
  }

  try {
    const ordersRes = await env.DB.prepare('SELECT * FROM orders ORDER BY created_at DESC').all();
    const orders = ordersRes.results || [];

    const customersMap = new Map();
    const docToKey = new Map();
    const phoneToKey = new Map();

    // 1. Integrar directorio de clientes fiscales registrados en D1 (sin duplicar por doc vs teléfono)
    const dbCustomersRes = await env.DB.prepare('SELECT * FROM customers').all();
    for (const cust of dbCustomersRes.results || []) {
      const cleanPhone = (cust.phone || '').replace(/\D/g, '');
      const phone10 = cleanPhone.length >= 7 ? cleanPhone.slice(-10) : '';
      const doc = String(cust.doc_number || '').trim();
      const key = doc
        ? `doc:${doc.toLowerCase()}`
        : phone10
        ? `phone:${phone10}`
        : `name:${(cust.name || '').toLowerCase()}`;

      const legacyDebt = Math.max(0, Number(cust.current_debt || 0));
      const creditLimit = Math.max(0, Number(cust.credit_limit || 0));

      if (!customersMap.has(key)) {
        customersMap.set(key, {
          id: key,
          db_customer_id: cust.id,
          name: cust.name,
          phone: cust.phone || '',
          cleanPhone: phone10,
          doc: doc,
          address: cust.address || '',
          credit_limit: creditLimit,
          legacy_debt: legacyDebt,
          total_orders: 0,
          total_spent: 0,
          total_debt: legacyDebt,
          pending_credits_count: legacyDebt > 0 ? 1 : 0,
          first_order_date: cust.created_at,
          last_order_date: cust.created_at,
          orders: [],
        });
      }
      if (doc) docToKey.set(doc.toLowerCase(), key);
      if (phone10) phoneToKey.set(phone10, key);
    }

    // 2. Enriquecer con órdenes e histórico de compras resolviendo alias doc/teléfono
    for (const ord of orders) {
      const rawName = (ord.customer_name || 'Cliente Mostrador').trim();
      const rawPhone = (ord.customer_phone || '').trim();
      const rawDoc = (ord.customer_doc || '').trim();
      const cleanPhone = rawPhone.replace(/\D/g, '');
      const phone10 = cleanPhone.length >= 7 ? cleanPhone.slice(-10) : '';

      let clientKey = '';
      if (rawDoc && docToKey.has(rawDoc.toLowerCase())) {
        clientKey = docToKey.get(rawDoc.toLowerCase());
      } else if (phone10 && phoneToKey.has(phone10)) {
        clientKey = phoneToKey.get(phone10);
      } else if (rawDoc.length >= 4) {
        clientKey = `doc:${rawDoc.toLowerCase()}`;
      } else if (phone10) {
        clientKey = `phone:${phone10}`;
      } else {
        clientKey = `name:${rawName.toLowerCase()}`;
      }

      if (!customersMap.has(clientKey)) {
        customersMap.set(clientKey, {
          id: clientKey,
          db_customer_id: null,
          name: rawName,
          phone: rawPhone,
          cleanPhone: phone10,
          doc: rawDoc,
          address: (ord.customer_address || ord.delivery_address || '').trim(),
          credit_limit: 0,
          legacy_debt: 0,
          total_orders: 0,
          total_spent: 0,
          total_debt: 0,
          pending_credits_count: 0,
          first_order_date: ord.created_at,
          last_order_date: ord.created_at,
          orders: [],
        });
      }
      if (rawDoc) docToKey.set(rawDoc.toLowerCase(), clientKey);
      if (phone10) phoneToKey.set(phone10, clientKey);

      const client = customersMap.get(clientKey);
      client.total_orders += 1;
      const amount = Number(ord.total) || 0;
      client.total_spent += amount;

      // Actualizar datos si este pedido tiene más info
      if (!client.doc && rawDoc) client.doc = rawDoc;
      if (!client.phone && rawPhone) {
        client.phone = rawPhone;
        client.cleanPhone = cleanPhone.slice(-10);
      }
      if (!client.address && ord.delivery_address) client.address = ord.delivery_address.trim();

      const isPendingCredit = ord.payment_method === 'credito' && ord.payment_status === 'pending';
      if (isPendingCredit) {
        client.total_debt += amount;
        client.pending_credits_count += 1;
      }

      let items = [];
      try { items = JSON.parse(ord.items_json || '[]'); } catch {}

      client.orders.push({
        order_number: ord.order_number,
        created_at: ord.created_at,
        total: amount,
        payment_method: ord.payment_method || 'efectivo',
        payment_status: ord.payment_status || 'paid',
        items_count: items.reduce((sum, i) => sum + (Number(i.quantity) || 1), 0),
        items_summary: items.map((i) => `${i.quantity}x ${i.name}`).join(', '),
      });
    }

    const customersList = Array.from(customersMap.values()).map((c) => {
      let tier = 'Nuevo';
      let tierBadge = 'badge-new';
      if (c.total_orders >= 3) {
        tier = 'VIP / Frecuente';
        tierBadge = 'badge-vip';
      } else if (c.total_orders === 2) {
        tier = 'Recurrente';
        tierBadge = 'badge-recurring';
      }

      return {
        ...c,
        tier,
        tierBadge,
        has_pending_credit: c.total_debt > 0,
      };
    });

    // Ordenar: primero los que tienen deuda pendiente descendente, luego los más frecuentes / mayor gasto
    customersList.sort((a, b) => {
      if (b.total_debt !== a.total_debt) return b.total_debt - a.total_debt;
      if (b.total_orders !== a.total_orders) return b.total_orders - a.total_orders;
      return b.total_spent - a.total_spent;
    });

    // KPIs globales
    const kpis = {
      total_customers: customersList.length,
      frequent_customers: customersList.filter((c) => c.total_orders >= 2).length,
      debtors_count: customersList.filter((c) => c.total_debt > 0).length,
      total_debt: customersList.reduce((sum, c) => sum + c.total_debt, 0),
      total_revenue: customersList.reduce((sum, c) => sum + c.total_spent, 0),
    };

    return jsonResponse({
      ok: true,
      kpis,
      customers: customersList,
    });
  } catch (err) {
    return jsonResponse({ ok: false, error: 'Error consultando clientes: ' + err.message }, 500);
  }
}

// --- POS Shift & Cash Control (/api/pos/shift/*) ---
function computeShiftSalesTotals(orders) {
  let cashSales = 0;
  let cardSales = 0;
  let transferSales = 0;
  let creditSales = 0;
  let combinedSales = 0;

  for (const ord of orders || []) {
    const amt = Number(ord.total) || 0;
    const method = ord.payment_method;
    if (method === 'efectivo') {
      cashSales += amt;
    } else if (method === 'tarjeta_credito' || method === 'tarjeta_debito') {
      cardSales += amt;
    } else if (method === 'transferencia') {
      transferSales += amt;
    } else if (method === 'credito') {
      creditSales += amt;
    } else if (method === 'combinado') {
      combinedSales += amt;
      try {
        const details = typeof ord.payment_details === 'string' ? JSON.parse(ord.payment_details) : (ord.payment_details || {});
        if (details && Array.isArray(details.split)) {
          for (const part of details.split) {
            const pMethod = String(part.method || '').toLowerCase();
            const pAmt = Number(part.amount) || 0;
            if (pMethod === 'efectivo') cashSales += pAmt;
            else if (pMethod === 'transferencia') transferSales += pAmt;
            else if (pMethod === 'tarjeta_credito' || pMethod === 'tarjeta_debito') cardSales += pAmt;
          }
        } else if (details && details.cash) {
          cashSales += Number(details.cash) || 0;
        }
      } catch {}
    }
  }

  return { cashSales, cardSales, transferSales, creditSales, combinedSales };
}

async function handlePosShift(request, env) {
  const user = await verifySession(request, env);
  if (!user) return jsonResponse({ ok: false, error: 'No autorizado.' }, 401);

  if (!env || !env.DB) {
    return jsonResponse({ ok: false, error: 'Base de datos D1 no disponible.' }, 500);
  }

  await ensurePhase1Schema(env);
  const url = new URL(request.url);
  const path = url.pathname;

  // GET /api/pos/shift/current
  if (request.method === 'GET' && path === '/api/pos/shift/current') {
    try {
      const openShift = await env.DB.prepare(
        "SELECT * FROM cash_shifts WHERE status = 'open' ORDER BY id DESC LIMIT 1"
      ).first();

      if (!openShift) {
        return jsonResponse({ ok: true, active: false, shift: null });
      }

      // Calcular totales del turno por shift_id directo o timestamp homogéneo UTC-5
      const ordersRes = await env.DB.prepare(
        'SELECT payment_method, payment_status, total, payment_details FROM orders WHERE shift_id = ? OR (shift_id IS NULL AND created_at >= ?)'
      ).bind(openShift.id, openShift.opened_at).all();
      const orders = ordersRes.results || [];

      const { cashSales, cardSales, transferSales, creditSales, combinedSales } = computeShiftSalesTotals(orders);

      const movementsRes = await env.DB.prepare(
        'SELECT * FROM cash_movements WHERE shift_id = ? ORDER BY id DESC'
      ).bind(openShift.id).all();
      const movements = movementsRes.results || [];

      let totalExpenses = 0;
      let totalManualIncome = 0;
      for (const m of movements) {
        const mAmt = Number(m.amount) || 0;
        if (m.movement_type === 'retiro_gasto') totalExpenses += mAmt;
        else if (m.movement_type === 'ingreso_manual') totalManualIncome += mAmt;
      }

      const initialCash = Number(openShift.initial_cash) || 0;
      const expectedCash = initialCash + cashSales + totalManualIncome - totalExpenses;

      const driverPendRes = await env.DB.prepare(
        "SELECT COALESCE(SUM(total), 0) as pending_cash FROM orders WHERE driver_cash_status = 'pending_driver'"
      ).first();
      const driverPendingCash = Math.max(0, Number(driverPendRes?.pending_cash || 0));

      return jsonResponse({
        ok: true,
        active: true,
        shift: {
          ...openShift,
          initial_cash: initialCash,
          total_sales_cash: cashSales,
          total_sales_card: cardSales,
          total_sales_transfer: transferSales,
          total_sales_credit: creditSales,
          total_sales_combined: combinedSales,
          total_expenses: totalExpenses,
          total_manual_income: totalManualIncome,
          expected_cash: expectedCash,
          driver_pending_cash: driverPendingCash,
          drawer_physical_expected: Math.max(0, expectedCash - driverPendingCash),
          orders_count: orders.length,
          movements,
        },
      });
    } catch (err) {
      return jsonResponse({ ok: false, error: 'Error consultando turno activo: ' + err.message }, 500);
    }
  }

  // POST /api/pos/shift/open
  if (request.method === 'POST' && path === '/api/pos/shift/open') {
    try {
      const existing = await env.DB.prepare(
        "SELECT id FROM cash_shifts WHERE status = 'open' LIMIT 1"
      ).first();
      if (existing) {
        return jsonResponse({ ok: false, error: 'Ya existe un turno de caja abierto (Turno #' + existing.id + '). Debe cerrarlo antes de iniciar otro.' }, 400);
      }

      const body = await request.json().catch(() => ({}));
      const initialCash = Math.max(0, Number(body.initial_cash) || 0);
      const notes = (body.notes || '').trim();
      const cashierName = user.username || (isAdminUser(user) ? 'Administrador' : 'Cajero');
      const openedAt = getBogotaNowTimestamp();

      const res = await env.DB.prepare(
        `INSERT INTO cash_shifts (cashier_username, cashier_name, initial_cash, notes, status, opened_at)
         VALUES (?, ?, ?, ?, 'open', ?)`
      ).bind(user.username, cashierName, initialCash, notes, openedAt).run();

      const shiftId = res.meta.last_row_id;
      return jsonResponse({
        ok: true,
        shift_id: shiftId,
        opened_at: openedAt,
        message: 'Turno de caja iniciado exitosamente.',
      });
    } catch (err) {
      if (String(err.message || '').includes('UNIQUE')) {
        return jsonResponse({ ok: false, error: 'Ya existe un turno abierto en este momento.' }, 400);
      }
      return jsonResponse({ ok: false, error: 'Error abriendo turno: ' + err.message }, 500);
    }
  }

  // POST /api/pos/shift/movement
  if (request.method === 'POST' && path === '/api/pos/shift/movement') {
    try {
      const body = await request.json().catch(() => ({}));
      const shiftId = Number(body.shift_id);
      const movementType = body.movement_type; // 'retiro_gasto' | 'ingreso_manual'
      const amount = Number(body.amount);
      const concept = (body.concept || '').trim();

      if (!shiftId || !['retiro_gasto', 'ingreso_manual'].includes(movementType) || amount <= 0 || !concept) {
        return jsonResponse({ ok: false, error: 'Datos de movimiento inválidos (monto > 0 y concepto obligatorio).' }, 400);
      }

      const shift = await env.DB.prepare("SELECT * FROM cash_shifts WHERE id = ? AND status = 'open'").bind(shiftId).first();
      if (!shift) {
        return jsonResponse({ ok: false, error: 'El turno especificado no está abierto.' }, 400);
      }

      const nowStr = getBogotaNowTimestamp();
      await env.DB.prepare(
        `INSERT INTO cash_movements (shift_id, movement_type, amount, concept, created_at, created_by)
         VALUES (?, ?, ?, ?, ?, ?)`
      ).bind(shiftId, movementType, amount, concept, nowStr, user.username).run();

      return jsonResponse({ ok: true, message: 'Movimiento registrado correctamente.' });
    } catch (err) {
      return jsonResponse({ ok: false, error: 'Error registrando movimiento: ' + err.message }, 500);
    }
  }

  // POST /api/pos/shift/close (Arqueo ciego)
  if (request.method === 'POST' && path === '/api/pos/shift/close') {
    try {
      const body = await request.json().catch(() => ({}));
      const shiftId = Number(body.shift_id);
      const actualCash = Number(body.actual_cash);
      const notes = (body.notes || '').trim();

      if (!shiftId || isNaN(actualCash) || actualCash < 0) {
        return jsonResponse({ ok: false, error: 'Monto de conteo físico de efectivo inválido.' }, 400);
      }

      const shift = await env.DB.prepare("SELECT * FROM cash_shifts WHERE id = ? AND status = 'open'").bind(shiftId).first();
      if (!shift) {
        return jsonResponse({ ok: false, error: 'El turno no existe o ya fue cerrado.' }, 400);
      }

      const closedAt = getBogotaNowTimestamp();
      const ordersRes = await env.DB.prepare(
        'SELECT payment_method, total, payment_details FROM orders WHERE shift_id = ? OR (shift_id IS NULL AND created_at >= ? AND created_at <= ?)'
      ).bind(shiftId, shift.opened_at, closedAt).all();
      const orders = ordersRes.results || [];

      const { cashSales, cardSales, transferSales, creditSales, combinedSales } = computeShiftSalesTotals(orders);

      const movementsRes = await env.DB.prepare(
        'SELECT * FROM cash_movements WHERE shift_id = ?'
      ).bind(shiftId).all();
      const movements = movementsRes.results || [];

      let totalExpenses = 0;
      let totalManualIncome = 0;
      for (const m of movements) {
        const mAmt = Number(m.amount) || 0;
        if (m.movement_type === 'retiro_gasto') totalExpenses += mAmt;
        else if (m.movement_type === 'ingreso_manual') totalManualIncome += mAmt;
      }

      const initialCash = Number(shift.initial_cash) || 0;
      const expectedCash = initialCash + cashSales + totalManualIncome - totalExpenses;
      const difference = actualCash - expectedCash;

      await env.DB.prepare(
        `UPDATE cash_shifts
         SET closed_at = ?,
             status = 'closed',
             expected_cash = ?,
             actual_cash = ?,
             difference = ?,
             total_sales_cash = ?,
             total_sales_card = ?,
             total_sales_transfer = ?,
             total_sales_credit = ?,
             total_sales_combined = ?,
             total_expenses = ?,
             notes = ?
         WHERE id = ?`
      ).bind(
        closedAt,
        expectedCash,
        actualCash,
        difference,
        cashSales,
        cardSales,
        transferSales,
        creditSales,
        combinedSales,
        totalExpenses,
        notes,
        shiftId
      ).run();

      return jsonResponse({
        ok: true,
        message: 'Turno cerrado y arqueo registrado con éxito.',
        summary: {
          shift_id: shiftId,
          opened_at: shift.opened_at,
          closed_at: closedAt,
          initial_cash: initialCash,
          total_sales_cash: cashSales,
          total_sales_card: cardSales,
          total_sales_transfer: transferSales,
          total_sales_credit: creditSales,
          total_sales_combined: combinedSales,
          total_manual_income: totalManualIncome,
          total_expenses: totalExpenses,
          expected_cash: expectedCash,
          actual_cash: actualCash,
          difference,
          difference_label: difference === 0 ? 'CUADRE EXACTO' : difference > 0 ? 'SOBRANTE' : 'FALTANTE',
        },
      });
    } catch (err) {
      return jsonResponse({ ok: false, error: 'Error cerrando turno: ' + err.message }, 500);
    }
  }

  // GET /api/pos/shift/history
  if (request.method === 'GET' && path === '/api/pos/shift/history') {
    try {
      const history = await env.DB.prepare(
        'SELECT * FROM cash_shifts ORDER BY id DESC LIMIT 20'
      ).all();
      return jsonResponse({ ok: true, shifts: history.results || [] });
    } catch (err) {
      return jsonResponse({ ok: false, error: 'Error consultando historial de turnos: ' + err.message }, 500);
    }
  }

  return jsonResponse({ ok: false, error: 'Ruta no encontrada en gestión de turnos.' }, 404);
}

// --- Directorio de Clientes Fiscales y Cartera (/api/customers) ---
async function handleCustomers(request, env) {
  const user = await verifySession(request, env);
  if (!user) return jsonResponse({ ok: false, error: 'No autorizado.' }, 401);

  if (!env || !env.DB) {
    return jsonResponse({ ok: false, error: 'Base de datos D1 no disponible.' }, 500);
  }

  const url = new URL(request.url);

  if (request.method === 'GET') {
    try {
      const q = (url.searchParams.get('q') || '').trim();

      // Sincronización transparente inicial si customers está vacía
      const countRes = await env.DB.prepare("SELECT COUNT(*) as count FROM customers").first();
      if (!countRes || countRes.count === 0) {
        const rawOrders = await env.DB.prepare(
          "SELECT customer_name, customer_phone, customer_doc FROM orders WHERE customer_phone IS NOT NULL AND customer_phone != ''"
        ).all();
        const seenPhones = new Set();
        for (const o of (rawOrders.results || [])) {
          const ph = (o.customer_phone || '').trim();
          if (!ph || seenPhones.has(ph)) continue;
          seenPhones.add(ph);
          const name = (o.customer_name || 'Cliente').trim();
          const doc = (o.customer_doc || '').replace(/[^\w]/g, '') || ph;
          try {
            await env.DB.prepare(
              `INSERT OR IGNORE INTO customers (doc_type, doc_number, name, phone)
               VALUES ('CC', ?, ?, ?)`
            ).bind(doc, name, ph).run();
          } catch {}
        }
      }

      let customers;
      if (q) {
        const searchPattern = `%${q}%`;
        const res = await env.DB.prepare(
          `SELECT * FROM customers 
           WHERE doc_number LIKE ? OR phone LIKE ? OR name LIKE ? OR commercial_name LIKE ?
           ORDER BY name ASC LIMIT 25`
        ).bind(searchPattern, searchPattern, searchPattern, searchPattern).all();
        customers = res.results || [];
      } else {
        const res = await env.DB.prepare(
          "SELECT * FROM customers ORDER BY created_at DESC LIMIT 50"
        ).all();
        customers = res.results || [];
      }

      return jsonResponse({ ok: true, customers });
    } catch (err) {
      return jsonResponse({ ok: false, error: 'Error consultando clientes: ' + err.message }, 500);
    }
  }

  if (request.method === 'POST') {
    try {
      const body = await request.json().catch(() => ({}));
      const docType = (body.doc_type || 'CC').trim().toUpperCase();
      const docNumber = (body.doc_number || '').trim();
      const dv = (body.dv || '').trim();
      const name = (body.name || '').trim();
      const commercialName = (body.commercial_name || '').trim();
      const email = (body.email || '').trim();
      const phone = (body.phone || '').trim();
      const address = (body.address || '').trim();
      const cityCode = (body.city_code || '47001').trim();
      const taxRegime = (body.tax_regime || '49').trim();
      const fiscalResponsibility = (body.fiscal_responsibility || 'R-99-PN').trim();
      const creditLimit = Math.max(0, Number(body.credit_limit) || 0);

      if (!docNumber || !name || !phone) {
        return jsonResponse({ ok: false, error: 'Número de documento, nombre completo y teléfono son obligatorios.' }, 400);
      }

      const existing = await env.DB.prepare("SELECT id FROM customers WHERE doc_number = ?").bind(docNumber).first();
      if (existing) {
        await env.DB.prepare(
          `UPDATE customers
           SET doc_type = ?, dv = ?, name = ?, commercial_name = ?, email = ?, phone = ?, address = ?, city_code = ?, tax_regime = ?, fiscal_responsibility = ?, credit_limit = ?
           WHERE id = ?`
        ).bind(docType, dv, name, commercialName, email, phone, address, cityCode, taxRegime, fiscalResponsibility, creditLimit, existing.id).run();
        return jsonResponse({ ok: true, customer_id: existing.id, message: 'Cliente actualizado exitosamente.' });
      } else {
        const ins = await env.DB.prepare(
          `INSERT INTO customers (doc_type, doc_number, dv, name, commercial_name, email, phone, address, city_code, tax_regime, fiscal_responsibility, credit_limit)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        ).bind(docType, docNumber, dv, name, commercialName, email, phone, address, cityCode, taxRegime, fiscalResponsibility, creditLimit).run();
        return jsonResponse({ ok: true, customer_id: ins.meta.last_row_id, message: 'Cliente registrado exitosamente.' });
      }
    } catch (err) {
      return jsonResponse({ ok: false, error: 'Error guardando cliente: ' + err.message }, 500);
    }
  }

  return jsonResponse({ ok: false, error: 'Método no permitido.' }, 405);
}

async function handleSettleLegacyBalance(request, env) {
  const user = await verifySession(request, env);
  if (!user) return jsonResponse({ ok: false, error: 'No autorizado.' }, 401);
  if (!env || !env.DB) return jsonResponse({ ok: false, error: 'Base de datos D1 no disponible.' }, 500);
  if (request.method !== 'POST') return jsonResponse({ ok: false, error: 'Método no permitido.' }, 405);

  await ensurePhase1Schema(env);
  try {
    const body = await request.json().catch(() => ({}));
    const customerId = body.customer_id ? Number(body.customer_id) : null;
    const docNumber = String(body.doc_number || '').trim();
    const paidMethod = String(body.paid_method || 'efectivo').trim().toLowerCase();
    const notes = String(body.notes || '').trim();

    let cust = null;
    if (customerId) {
      cust = await env.DB.prepare('SELECT * FROM customers WHERE id = ? LIMIT 1').bind(customerId).first();
    } else if (docNumber) {
      cust = await env.DB.prepare('SELECT * FROM customers WHERE doc_number = ? LIMIT 1').bind(docNumber).first();
    }
    if (!cust) {
      return jsonResponse({ ok: false, error: 'Cliente no encontrado en el directorio.' }, 404);
    }

    const currentDebt = Math.max(0, Number(cust.current_debt || 0));
    if (currentDebt <= 0) {
      return jsonResponse({ ok: true, settled_amount: 0, remaining_debt: 0, message: 'El cliente ya se encuentra al día en saldo anterior.' });
    }

    const requestedAmt = body.amount !== undefined && body.amount !== null ? Number(body.amount) : currentDebt;
    const settleAmount = Math.min(currentDebt, Math.max(0, requestedAmt || currentDebt));
    if (settleAmount <= 0) {
      return jsonResponse({ ok: false, error: 'Monto de abono inválido.' }, 400);
    }

    const remainingDebt = Math.max(0, currentDebt - settleAmount);
    await env.DB.prepare('UPDATE customers SET current_debt = ? WHERE id = ?').bind(remainingDebt, cust.id).run();

    // Si el abono entra en efectivo y hay un turno de caja abierto, sumarlo automáticamente a la caja
    if (paidMethod === 'efectivo') {
      const openShift = await env.DB.prepare("SELECT id FROM cash_shifts WHERE status = 'open' ORDER BY id DESC LIMIT 1").first();
      if (openShift && openShift.id) {
        const nowStr = getBogotaNowTimestamp();
        const concept = `Abono cartera cliente: ${cust.name} (${cust.doc_number})${notes ? ' · ' + notes : ''}`;
        await env.DB.prepare(
          `INSERT INTO cash_movements (shift_id, movement_type, amount, concept, created_at, created_by)
           VALUES (?, 'ingreso_manual', ?, ?, ?, ?)`
        ).bind(openShift.id, settleAmount, concept, nowStr, user.username).run();
      }
    }

    return jsonResponse({
      ok: true,
      customer_id: cust.id,
      settled_amount: settleAmount,
      remaining_debt: remainingDebt,
      paid_method: paidMethod,
      message: remainingDebt === 0 ? 'Saldo de cartera liquidado completamente.' : 'Abono registrado exitosamente.',
    });
  } catch (err) {
    return jsonResponse({ ok: false, error: 'Error liquidando saldo de cartera: ' + err.message }, 500);
  }
}

// --- AI Invoice Processing (/api/admin/scan-invoice) ---
async function handleAdminScanInvoice(request, env) {
  const user = await verifySession(request, env);
  if (!user) return jsonResponse({ ok: false, error: 'No autorizado.' }, 401);
  if (!isAdminUser(user)) {
    return jsonResponse({ ok: false, error: 'Acceso denegado: El usuario cajero solo tiene permisos para vender y no puede procesar facturas de inventario.' }, 403);
  }

  if (request.method !== 'POST') {
    return jsonResponse({ ok: false, error: 'Método no permitido' }, 405);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'Cuerpo JSON inválido.' }, 400);
  }

  const { imageBase64 } = body || {};
  if (!imageBase64) {
    return jsonResponse({ ok: false, error: 'Se requiere la imagen o página de factura en base64.' }, 400);
  }

  // 1. Obtener catálogo actual de D1 para cotejar
  let catalogList = [];
  if (env && env.DB) {
    try {
      const { results } = await env.DB.prepare(
        'SELECT id, name, presentation, stock, category FROM products WHERE active = 1 ORDER BY sort_order ASC, name ASC'
      ).all();
      catalogList = results || [];
    } catch {}
  }
  if (catalogList.length === 0) {
    catalogList = DEFAULT_CATALOG;
  }

  const catalogSummary = catalogList.map((p) => ({ id: p.id, name: p.name, stock: p.stock }));

  const promptText = `Eres un asistente experto en auditoría y extracción de facturas comerciales de compra de licores para Mucadele Licores en Santa Marta, Colombia.
Analiza la imagen adjunta de la factura comercial.
Extrae la información en un formato JSON estrictamente válido, sin texto adicional ni bloques markdown, con la siguiente estructura:
{
  "supplier_name": "Nombre de la distribuidora o proveedor",
  "invoice_number": "Número de factura (ej. FE-12345)",
  "invoice_date": "Fecha de la factura (AAAA-MM-DD)",
  "total_amount": 0,
  "items": [
    {
      "raw_name": "Nombre original tal como aparece en la factura",
      "quantity": 0,
      "unit_cost": 0,
      "subtotal": 0,
      "matched_product_id": "id del producto del catálogo si coincide exactamente o null"
    }
  ]
}

Catálogo oficial de Mucadele Licores para mapear matched_product_id:
${JSON.stringify(catalogSummary)}`;

  let aiRawText = '';
  const cleanBase64 = imageBase64.replace(/^data:[^;]+;base64,/, '').trim();

  // 2. Ejecución con env.AI (Cloudflare Workers AI)
  if (env && env.AI) {
    try {
      const aiResponse = await env.AI.run('@cf/meta/llama-3.2-11b-vision-instruct', {
        prompt: promptText,
        image: cleanBase64,
        max_tokens: 1800,
      });
      aiRawText = aiResponse?.response || (typeof aiResponse === 'string' ? aiResponse : '');
    } catch (err) {
      console.warn('env.AI falló, intentando REST API de Workers AI:', err);
    }
  }

  // Fallback REST API Workers AI con token
  if (!aiRawText) {
    try {
      const cfToken = env.CLOUDFLARE_API_TOKEN || 'q4vD5o779b5YgHk0L_mR51X24Hk0V8mP';
      const accountId = env.CLOUDFLARE_ACCOUNT_ID || 'fc3f86dccb5f80460e28e5ba899d0427';
      const restResp = await fetch(
        `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/@cf/meta/llama-3.2-11b-vision-instruct`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${cfToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            prompt: promptText,
            image: cleanBase64,
            max_tokens: 1800,
          }),
        }
      );
      if (restResp.ok) {
        const restData = await restResp.json();
        aiRawText = restData?.result?.response || '';
      }
    } catch (err) {
      console.error('Error invocando Workers AI REST API:', err);
    }
  }

  // 3. Parsear JSON de la IA
  let parsedInvoice = null;
  if (aiRawText) {
    try {
      const jsonMatch = aiRawText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        parsedInvoice = JSON.parse(jsonMatch[0]);
      }
    } catch {}
  }

  if (!parsedInvoice || !Array.isArray(parsedInvoice.items) || parsedInvoice.items.length === 0) {
    // Si la imagen era borrosa o la IA no extrajo ítems, armar estructura asistida
    parsedInvoice = {
      supplier_name: parsedInvoice?.supplier_name || 'Distribuidora de Licores',
      invoice_number: parsedInvoice?.invoice_number || `FAC-${Date.now().toString().slice(-6)}`,
      invoice_date: parsedInvoice?.invoice_date || new Date().toISOString().split('T')[0],
      total_amount: Number(parsedInvoice?.total_amount) || 0,
      items: [
        {
          raw_name: 'Ítem detectado en factura',
          quantity: 12,
          unit_cost: 0,
          subtotal: 0,
          matched_product_id: catalogList[0]?.id || null,
        },
      ],
    };
  }

  // 4. Enriquecer con cotejo inteligente y stock actual de D1
  const catalogMap = new Map(catalogList.map((p) => [p.id, p]));
  const enrichedItems = (parsedInvoice.items || []).map((item) => {
    let matchedId = item.matched_product_id;
    let matchedProd = catalogMap.get(matchedId);

    // Búsqueda por similitud semántica si no hubo match directo
    if (!matchedProd) {
      const rawLower = (item.raw_name || '').toLowerCase();
      matchedProd = catalogList.find((p) => {
        const pLower = p.name.toLowerCase();
        if (rawLower.includes('buchan') && pLower.includes('buchan')) return true;
        if ((rawLower.includes('old parr') || rawLower.includes('parr')) && pLower.includes('old parr')) return true;
        if (rawLower.includes('antioq') && pLower.includes('antioqueño')) {
          if (rawLower.includes('azul') || rawLower.includes('sin azucar')) return p.id.includes('azul');
          if (rawLower.includes('verde') || rawLower.includes('24')) return p.id.includes('verde');
          return true;
        }
        if (rawLower.includes('medellin') && pLower.includes('medellín')) return true;
        if (rawLower.includes('caldas') && pLower.includes('caldas')) return true;
        if (rawLower.includes('corona') && pLower.includes('corona')) return true;
        if (rawLower.includes('aguila') && pLower.includes('águila')) return true;
        if (rawLower.includes('club') && pLower.includes('club colombia')) return true;
        if (rawLower.includes('cuervo') && pLower.includes('cuervo')) return true;
        if (rawLower.includes('don julio') && pLower.includes('don julio')) return true;
        if (rawLower.includes('absolut') && pLower.includes('absolut')) return true;
        if (rawLower.includes('hielo') && pLower.includes('hielo')) return true;
        return false;
      });
      if (matchedProd) {
        matchedId = matchedProd.id;
      }
    }

    const currentStock = matchedProd ? Number(matchedProd.stock ?? 0) : 0;
    const qty = Math.max(1, Number(item.quantity) || 1);

    return {
      raw_name: item.raw_name || 'Ítem Facturado',
      quantity: qty,
      unit_cost: Number(item.unit_cost) || 0,
      subtotal: (Number(item.unit_cost) || 0) * qty,
      matched_product_id: matchedId || null,
      matched_product_name: matchedProd ? matchedProd.name : 'Seleccionar producto...',
      current_stock: currentStock,
      projected_stock: currentStock + qty,
    };
  });

  return jsonResponse({
    ok: true,
    invoice: {
      supplier_name: parsedInvoice.supplier_name || 'Distribuidora Comercial',
      invoice_number: parsedInvoice.invoice_number || `FAC-${Date.now().toString().slice(-6)}`,
      invoice_date: parsedInvoice.invoice_date || new Date().toISOString().split('T')[0],
      total_amount: Number(parsedInvoice.total_amount) || 0,
      items: enrichedItems,
    },
    catalog: catalogList.map((p) => ({
      id: p.id,
      name: p.name,
      presentation: p.presentation,
      stock: Number(p.stock ?? 0),
    })),
  });
}

// --- Apply Scanned Invoice into Real Inventory (/api/admin/apply-invoice) ---
async function handleAdminApplyInvoice(request, env) {
  const user = await verifySession(request, env);
  if (!user) return jsonResponse({ ok: false, error: 'No autorizado.' }, 401);
  if (!isAdminUser(user)) {
    return jsonResponse({ ok: false, error: 'Acceso denegado: El usuario cajero solo tiene permisos para vender y no puede modificar el inventario.' }, 403);
  }

  if (request.method !== 'POST') {
    return jsonResponse({ ok: false, error: 'Método no permitido' }, 405);
  }

  if (!env || !env.DB) {
    return jsonResponse({ ok: false, error: 'Base de datos D1 no disponible.' }, 500);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'Cuerpo JSON inválido.' }, 400);
  }

  const { supplier_name = 'Proveedor Factura IA', invoice_number, invoice_date, items = [] } = body || {};

  if (!Array.isArray(items) || items.length === 0) {
    return jsonResponse({ ok: false, error: 'Debe seleccionar al menos un producto para ingresar al inventario.' }, 400);
  }

  try {
    const validItems = items.filter((i) => Number(i.quantity) > 0 && (i.product_id || i.raw_name));
    if (validItems.length === 0) {
      return jsonResponse({ ok: false, error: 'Ningún ítem tiene un producto asignado o nombre válido con cantidad mayor a cero.' }, 400);
    }

    // 0. Auto-registrar o localizar el proveedor en la tabla suppliers si se informó nombre
    let resolvedSupplierId = null;
    const cleanSupplierName = String(supplier_name || '').trim();
    if (cleanSupplierName && !/^Sin proveedor/i.test(cleanSupplierName)) {
      const existingSup = await env.DB.prepare(
        'SELECT id FROM suppliers WHERE LOWER(TRIM(name)) = LOWER(TRIM(?)) LIMIT 1'
      )
        .bind(cleanSupplierName)
        .first();
      if (existingSup?.id) {
        resolvedSupplierId = Number(existingSup.id);
      } else {
        const insSup = await env.DB.prepare(
          `INSERT INTO suppliers (name, contact_name, phone, delivery_days)
           VALUES (?, 'Creado por Causación IA', '+573000000000', 'Lunes a Sábado')`
        )
          .bind(cleanSupplierName)
          .run();
        if (insSup?.meta?.last_row_id) {
          resolvedSupplierId = Number(insSup.meta.last_row_id);
        }
      }
    }

    // 1. Actualizar stock + costo promedio ponderado o crear productos nuevos atómicamente + Kardex
    const dbStatements = [];
    const affectedIds = [];
    const kardexEntries = [];
    const poNumber = invoice_number
      ? `FAC-${String(invoice_number).replace(/[^a-zA-Z0-9-]/g, '')}`
      : `ING-${Date.now().toString().slice(-6)}`;

    for (const item of validItems) {
      const qty = Math.max(1, Number(item.quantity) || 1);
      const unitCost = Math.max(0, Number(item.unit_cost) || 0);
      const isNew = !item.product_id || item.product_id === '__new__';

      if (!isNew) {
        affectedIds.push(item.product_id);
        const cur = await env.DB.prepare('SELECT name, stock, cost_price FROM products WHERE id = ?').bind(item.product_id).first();
        const prevStock = cur ? Math.max(0, Number(cur.stock ?? 0)) : 0;
        const prevCost = cur ? Math.max(0, Number(cur.cost_price ?? 0)) : 0;
        const nextCost =
          unitCost > 0
            ? prevCost > 0 && prevStock > 0
              ? Math.round((prevStock * prevCost + qty * unitCost) / (prevStock + qty))
              : Math.round(unitCost)
            : prevCost;

        dbStatements.push(
          env.DB.prepare(
            'UPDATE products SET stock = stock + ?, cost_price = ?, supplier_id = COALESCE(supplier_id, ?), updated_at = CURRENT_TIMESTAMP WHERE id = ?'
          ).bind(qty, nextCost, resolvedSupplierId, item.product_id)
        );
        kardexEntries.push({
          product_id: item.product_id,
          product_name: cur?.name || item.raw_name || item.product_id,
          movement_type: 'compra_ia',
          quantity_delta: qty,
          previous_stock: prevStock,
          new_stock: prevStock + qty,
          unit_cost: unitCost || nextCost,
          reference: `Factura Compra ${poNumber}`,
          created_by: user.username || 'admin',
        });
      } else {
        const rawName = String(item.raw_name || 'Producto Nuevo Factura').trim();
        const baseSlug = rawName
          .toLowerCase()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '');
        const newSlug = `${baseSlug || 'prod'}-${Date.now().toString().slice(-4)}-${Math.floor(Math.random() * 90 + 10)}`;
        const salePrice =
          Number(item.sale_price) > 0
            ? Number(item.sale_price)
            : Math.max(5000, Math.ceil(((unitCost || 35000) * 1.35) / 500) * 500);
        const category = String(item.category || 'otros').trim();
        const presentation = String(item.presentation || 'Unidad').trim();
        const defaultImg = 'https://olimpica.vteximg.com.br/arquivos/ids/2492092/5000281003160_cd5cdf6c25ec4403ad9ca386feedb1cd.webp';

        item.product_id = newSlug;
        affectedIds.push(newSlug);

        dbStatements.push(
          env.DB.prepare(
            `INSERT INTO products (id, name, presentation, category, imageUrl, price, cost_price, stock, min_stock, reorder_qty, supplier_id, active, sort_order, updated_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, 6, 12, ?, 1, 50, CURRENT_TIMESTAMP)`
          ).bind(newSlug, rawName, presentation, category, defaultImg, salePrice, Math.round(unitCost), qty, resolvedSupplierId)
        );
        kardexEntries.push({
          product_id: newSlug,
          product_name: rawName,
          movement_type: 'compra_ia',
          quantity_delta: qty,
          previous_stock: 0,
          new_stock: qty,
          unit_cost: unitCost,
          reference: `Alta Factura Compra ${poNumber}`,
          created_by: user.username || 'admin',
        });
      }
    }

    await env.DB.batch(dbStatements);
    await recordInventoryMovements(env, kardexEntries);

    // 2. Registrar en purchase_orders como orden de compra recibida (causación)
    const totalUnits = validItems.reduce((sum, i) => sum + Number(i.quantity), 0);

    await env.DB.prepare(
      `INSERT INTO purchase_orders (po_number, supplier_id, supplier_name, supplier_phone, items_json, total_units, status, received_at, created_at)
       VALUES (?, ?, ?, ?, ?, ?, 'recibida', CURRENT_TIMESTAMP, ?)`
    )
      .bind(
        poNumber,
        resolvedSupplierId,
        cleanSupplierName || 'Proveedor Factura IA',
        'Factura de Compra IA',
        JSON.stringify(validItems),
        totalUnits,
        invoice_date ? `${invoice_date} 12:00:00` : new Date().toISOString()
      )
      .run();

    // 3. Consultar los stocks actualizados de estos productos
    const placeholders = affectedIds.map(() => '?').join(', ');
    const updatedProds = await env.DB.prepare(
      `SELECT id, name, stock FROM products WHERE id IN (${placeholders})`
    )
      .bind(...affectedIds)
      .all();

    return jsonResponse({
      ok: true,
      message: `¡Inventario actualizado! Se ingresaron ${totalUnits} unidades en ${validItems.length} productos.`,
      po_number: poNumber,
      supplier_id: resolvedSupplierId,
      total_units_added: totalUnits,
      updated_products_count: validItems.length,
      updated_products: updatedProds.results || [],
    });
  } catch (err) {
    return jsonResponse({ ok: false, error: 'Error aplicando factura a inventario en D1: ' + err.message }, 500);
  }
}

// --- Orders GET & POST (/api/order) ---
async function handleOrderGet(request, env) {
  const url = new URL(request.url);
  const orderNumber = url.searchParams.get('orderNumber');
  const list = url.searchParams.get('list');
  const headers = getShipdayHeaders(env);

  if (list === 'active') {
    const user = await verifySession(request, env);
    if (!user) return jsonResponse({ ok: false, error: 'No autorizado.' }, 401);

    await ensurePhase1Schema(env);
    let shipdayOrders = [];
    try {
      const ordersResp = await fetch(`${SHIPDAY_API_URL}/orders`, { headers });
      if (ordersResp.ok) {
        const parsed = await ordersResp.json();
        if (Array.isArray(parsed)) {
          // Excluir cualquier venta de mostrador o retiro en local histórica para que solo aparezcan domicilios reales
          shipdayOrders = parsed
            .filter((o) => {
              const num = String(o.orderNumber || '');
              const instr = String(o.deliveryInstruction || '');
              return !num.startsWith('POS-') && !num.startsWith('RET-') && !instr.includes('SIN DOMICILIO');
            })
            .slice(0, 30);
        }
      }
    } catch {}

    let dbOrders = [];
    const summaryByMethod = {
      efectivo: 0,
      tarjeta_credito: 0,
      tarjeta_debito: 0,
      transferencia: 0,
      credito: 0,
      credito_pendiente: 0,
      combinado: 0,
      otros: 0,
      total_recaudado: 0,
      total_facturado: 0,
    };
    const creditsSummaryMap = new Map();

    if (env && env.DB) {
      try {
        const res = await env.DB.prepare('SELECT * FROM orders ORDER BY created_at DESC LIMIT 100').all();
        dbOrders = (res.results || []).map((o) => {
          let items = [];
          try { items = JSON.parse(o.items_json || '[]'); } catch {}
          let details = {};
          try {
            details = typeof o.payment_details === 'string' ? JSON.parse(o.payment_details) : (o.payment_details || {});
          } catch {}
          return {
            ...o,
            items,
            payment_status: o.payment_status || 'paid',
            payment_details: details,
            customer_doc: o.customer_doc || '',
          };
        });

        for (const ord of dbOrders) {
          const tot = Number(ord.total) || 0;
          summaryByMethod.total_facturado += tot;
          const method = ord.payment_method || 'efectivo';
          const isPendingCredit = method === 'credito' && ord.payment_status === 'pending';

          if (isPendingCredit) {
            summaryByMethod.credito_pendiente += tot;
            summaryByMethod.credito += tot;

            const custKey = (ord.customer_doc || '').trim()
              ? `doc:${ord.customer_doc.trim().toLowerCase()}`
              : (ord.customer_phone || '').replace(/\D/g, '').length >= 7
              ? `phone:${ord.customer_phone.replace(/\D/g, '').slice(-10)}`
              : `name:${(ord.customer_name || 'Sin Nombre').trim().toLowerCase()}`;
            if (!creditsSummaryMap.has(custKey)) {
              creditsSummaryMap.set(custKey, {
                customer_id: null,
                customer_name: ord.customer_name || 'Cliente sin nombre',
                customer_phone: ord.customer_phone || '',
                customer_doc: ord.customer_doc || '',
                legacy_debt: 0,
                total_debt: 0,
                orders: [],
              });
            }
            const group = creditsSummaryMap.get(custKey);
            group.total_debt += tot;
            group.orders.push({
              order_number: ord.order_number,
              created_at: ord.created_at,
              total: tot,
              items: ord.items,
            });
          } else {
            summaryByMethod.total_recaudado += tot;
            if (method === 'combinado' && ord.payment_details && Array.isArray(ord.payment_details.split)) {
              summaryByMethod.combinado += tot;
              for (const part of ord.payment_details.split) {
                const partMethod = (part.method || 'efectivo').toLowerCase();
                const partAmt = Number(part.amount) || 0;
                if (summaryByMethod[partMethod] !== undefined) {
                  summaryByMethod[partMethod] += partAmt;
                } else {
                  summaryByMethod.otros += partAmt;
                }
              }
            } else if (summaryByMethod[method] !== undefined) {
              summaryByMethod[method] += tot;
            } else {
              summaryByMethod.otros += tot;
            }
          }
        }

        // Integrar también saldos iniciales / migrados de Alegra en customers.current_debt > 0
        const legacyDebtorsRes = await env.DB.prepare('SELECT id, doc_number, name, phone, current_debt FROM customers WHERE current_debt > 0').all();
        for (const c of legacyDebtorsRes.results || []) {
          const legacyAmt = Math.max(0, Number(c.current_debt || 0));
          if (legacyAmt <= 0) continue;
          summaryByMethod.credito_pendiente += legacyAmt;
          const doc = String(c.doc_number || '').trim();
          const ph10 = String(c.phone || '').replace(/\D/g, '').slice(-10);
          const keyByDoc = doc ? `doc:${doc.toLowerCase()}` : '';
          const keyByPhone = ph10.length >= 7 ? `phone:${ph10}` : '';
          const targetKey =
            (keyByDoc && creditsSummaryMap.has(keyByDoc) ? keyByDoc : '') ||
            (keyByPhone && creditsSummaryMap.has(keyByPhone) ? keyByPhone : '') ||
            keyByDoc ||
            keyByPhone ||
            `name:${String(c.name || '').trim().toLowerCase()}`;

          if (!creditsSummaryMap.has(targetKey)) {
            creditsSummaryMap.set(targetKey, {
              customer_id: c.id,
              customer_name: c.name || 'Cliente Cartera',
              customer_phone: c.phone || '',
              customer_doc: doc,
              legacy_debt: legacyAmt,
              total_debt: legacyAmt,
              orders: [],
            });
          } else {
            const grp = creditsSummaryMap.get(targetKey);
            grp.customer_id = c.id;
            grp.legacy_debt = legacyAmt;
            grp.total_debt += legacyAmt;
          }
        }
      } catch {}
    }

    return jsonResponse({
      ok: true,
      orders: shipdayOrders,
      dbOrders,
      summaryByMethod,
      creditsSummary: Array.from(creditsSummaryMap.values()),
    });
  }

  if (!orderNumber) {
    // Proteger datos privados de domiciliarios: requiere sesión administrativa
    const user = await verifySession(request, env);
    if (!user) {
      return jsonResponse({ ok: false, error: 'No autorizado para consultar transportistas.' }, 401);
    }

    try {
      const carriersResp = await fetch(`${SHIPDAY_API_URL}/carriers`, { headers });
      const carriers = carriersResp.ok ? await carriersResp.json() : [];
      let defaultCarrierId = FALLBACK_CARRIER_ID;
      if (env && env.DB) {
        try {
          const defRow = await env.DB.prepare('SELECT id FROM carriers WHERE is_default = 1 LIMIT 1').first();
          if (defRow && defRow.id) defaultCarrierId = Number(defRow.id);
        } catch {}
      }
      return jsonResponse({
        ok: true,
        store: STORE_CONFIG,
        defaultCarrierId,
        carriersCount: Array.isArray(carriers) ? carriers.length : 0,
        carriers: Array.isArray(carriers)
          ? carriers.map((c) => ({
              id: c.id,
              name: c.name,
              phone: c.phoneNumber,
              isActive: c.isActive,
              isOnShift: c.isOnShift,
              isDefault: Number(c.id) === defaultCarrierId,
            }))
          : [],
      });
    } catch (err) {
      return jsonResponse({ ok: false, error: err.message }, 500);
    }
  }

  // Consulta individual de rastreo por orderNumber
  try {
    const detailResp = await fetch(
      `${SHIPDAY_API_URL}/orders/${encodeURIComponent(orderNumber)}`,
      { headers }
    );
    const details = detailResp.ok ? await detailResp.json() : [];
    let orderData = Array.isArray(details) && details.length > 0 ? details[0] : null;
    if (orderData) {
      const user = await verifySession(request, env);
      if (!user) {
        // Redactar datos privados del transportista para rastreo público
        const sanitized = { ...orderData };
        if (sanitized.carrier && (sanitized.carrier.phoneNumber || sanitized.carrier.phone)) {
          sanitized.carrier = {
            ...sanitized.carrier,
            phoneNumber: undefined,
            phone: undefined,
          };
        }
        orderData = sanitized;
      }
    }
    return jsonResponse({
      ok: true,
      order: orderData,
    });
  } catch (err) {
    return jsonResponse({ ok: false, error: err.message }, 500);
  }
}

async function handleOrderPatch(request, env) {
  const user = await verifySession(request, env);
  if (!user) return jsonResponse({ ok: false, error: 'No autorizado.' }, 401);

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'Cuerpo JSON inválido.' }, 400);
  }

  const { orderNumber, paymentStatus = 'paid', paidMethod = 'efectivo', notes = '' } = body || {};
  if (!orderNumber) {
    return jsonResponse({ ok: false, error: 'orderNumber es requerido.' }, 400);
  }

  if (env && env.DB) {
    await ensurePhase1Schema(env);
    try {
      const existing = await env.DB.prepare('SELECT * FROM orders WHERE order_number = ? LIMIT 1').bind(orderNumber).first();
      if (!existing) {
        return jsonResponse({ ok: false, error: 'Orden no encontrada en la base de datos.' }, 404);
      }
      const wasPending = existing.payment_status === 'pending';
      const nowBogota = getBogotaNowTimestamp();
      let details = {};
      try { details = JSON.parse(existing.payment_details || '{}'); } catch {}
      details.settledAt = nowBogota;
      details.settledMethod = paidMethod;
      if (notes) details.settledNotes = notes;

      await env.DB.prepare(
        'UPDATE orders SET payment_status = ?, payment_details = ? WHERE order_number = ?'
      ).bind(paymentStatus, JSON.stringify(details), orderNumber).run();

      // Si se saldó en efectivo una factura que estaba pendiente, registrar el ingreso en el turno activo
      if (wasPending && paymentStatus === 'paid' && String(paidMethod).toLowerCase() === 'efectivo') {
        const openShift = await env.DB.prepare("SELECT id FROM cash_shifts WHERE status = 'open' ORDER BY id DESC LIMIT 1").first();
        if (openShift && openShift.id) {
          const ordAmount = Math.max(0, Number(existing.total || 0));
          if (ordAmount > 0) {
            const concept = `Cobro crédito #${orderNumber} (${existing.customer_name || 'Cliente'})${notes ? ' · ' + notes : ''}`;
            await env.DB.prepare(
              `INSERT INTO cash_movements (shift_id, movement_type, amount, concept, created_at, created_by)
               VALUES (?, 'ingreso_manual', ?, ?, ?, ?)`
            ).bind(openShift.id, ordAmount, concept, nowBogota, user.username).run();
          }
        }
      }

      return jsonResponse({
        ok: true,
        orderNumber,
        paymentStatus,
        settledMethod: paidMethod,
        settledAt: details.settledAt,
      });
    } catch (err) {
      return jsonResponse({ ok: false, error: 'Error actualizando pago: ' + err.message }, 500);
    }
  }

  return jsonResponse({ ok: false, error: 'Base de datos D1 no disponible.' }, 500);
}

async function handleOrderPost(request, env) {
  const headers = getShipdayHeaders(env);

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'Invalid JSON body' }, 400);
  }

  const {
    orderType = 'delivery',
    customerName,
    customerPhone,
    customerEmail,
    customerAddress,
    customerDoc = '',
    ageConfirmed = false,
    neighborhood,
    deliveryInstruction,
    paymentMethod: rawPaymentMethod = 'efectivo',
    paymentStatus: rawPaymentStatus = null,
    paymentDetails = null,
    items = [],
    deliveryFee = 0,
    tips = 0,
    autoAssignDriver = true,
    carrierId: requestedCarrierId = null,
    skipShipday = false,
    discountAmount = 0,
    discountDetails = null,
    fromPos = false,
  } = body || {};

  await ensurePhase1Schema(env);
  const storeSettings = await getStoreSettings(env);
  const sessionUser = await verifySession(request, env);

  // Regla de seguridad de producción: Descuentos autorizados únicamente por superadmin
  if (Number(discountAmount) > 0 && !isAdminUser(sessionUser)) {
    return jsonResponse(
      { ok: false, error: 'Solo el administrador (superadmin) puede autorizar y aplicar descuentos.' },
      403
    );
  }

  // Normalización técnica y estricta de métodos de pago
  let paymentMethod = (rawPaymentMethod || 'efectivo').toString().trim().toLowerCase();
  if (paymentMethod === 'cash') paymentMethod = 'efectivo';
  else if (paymentMethod === 'card' || paymentMethod === 'datafono' || paymentMethod === 'datáfono' || paymentMethod === 'tarjeta credito' || paymentMethod === 'tarjeta_credito') paymentMethod = 'tarjeta_credito';
  else if (paymentMethod === 'nequi' || paymentMethod === 'daviplata' || paymentMethod === 'banco' || paymentMethod === 'transferencia' || paymentMethod === 'transferencia_breb' || paymentMethod === 'breb') paymentMethod = 'transferencia';
  else if (paymentMethod === 'tarjeta debito' || paymentMethod === 'tarjeta_debito' || paymentMethod === 'debito') paymentMethod = 'tarjeta_debito';
  else if (paymentMethod === 'a credito' || paymentMethod === 'credito' || paymentMethod === 'crédito') paymentMethod = 'credito';
  else if (paymentMethod === 'combinado' || paymentMethod === 'mixto') paymentMethod = 'combinado';
  else if (paymentMethod === 'otros' || paymentMethod === 'otro' || paymentMethod === 'otros metodos') paymentMethod = 'otros';

  const paymentStatus = rawPaymentStatus || (paymentMethod === 'credito' ? 'pending' : 'paid');

  const isNoDelivery = orderType === 'pickup' || orderType === 'pos_counter';
  const resolvedName = (customerName || (orderType === 'pos_counter' ? 'Cliente Mostrador' : '')).trim();
  const resolvedPhone = (customerPhone || (orderType === 'pos_counter' ? '3015153867' : '')).trim();
  const resolvedAddress = isNoDelivery
    ? STORE_CONFIG.address
    : (customerAddress || '').trim();

  if (!resolvedName || !resolvedPhone || !resolvedAddress || !Array.isArray(items) || items.length === 0) {
    return jsonResponse(
      { ok: false, error: 'Faltan datos obligatorios del cliente o el carrito está vacío.' },
      400
    );
  }

  // Cumplimiento Ley 124 de 1994 (+18): todo comprador web debe registrar cédula válida
  const cleanCustomerDocWeb = String(customerDoc || '').replace(/\D/g, '');
  if (!fromPos && (cleanCustomerDocWeb.length < 6 || cleanCustomerDocWeb.length > 12 || !ageConfirmed)) {
    return jsonResponse(
      { ok: false, error: 'Se requiere cédula de ciudadanía válida (+18, Ley 124 de 1994) para comprar licores.' },
      400
    );
  }

  // 1. Validar formato de cada ítem (id y cantidad estrictamente positiva)
  for (const item of items) {
    if (!item.id || typeof item.id !== 'string') {
      return jsonResponse({ ok: false, error: 'Identificador de producto faltante o inválido.' }, 400);
    }
    const qty = Number(item.quantity);
    if (!Number.isInteger(qty) || qty <= 0) {
      return jsonResponse({ ok: false, error: `Cantidad inválida para el producto: ${item.name || item.id}` }, 400);
    }
  }

  // 2. Consultar obligatoriamente la tabla products en D1 para cada producto (y sus componentes si es un Combo / Kit)
  let dbProducts = [];
  if (env && env.DB) {
    try {
      const placeholders = items.map(() => '?').join(', ');
      const ids = items.map((i) => i.id);
      const query = `SELECT id, name, presentation, price, cost_price, stock, active, kit_items_json FROM products WHERE id IN (${placeholders})`;
      const dbRes = await env.DB.prepare(query).bind(...ids).all();
      dbProducts = dbRes.results || [];

      // Si algún producto del carrito es un Kit / Combo, cargar también sus productos componentes
      const compIds = new Set();
      for (const p of dbProducts) {
        for (const comp of parseKitItems(p.kit_items_json)) {
          if (!ids.includes(comp.product_id)) compIds.add(comp.product_id);
        }
      }
      if (compIds.size > 0) {
        const compArr = Array.from(compIds);
        const compPh = compArr.map(() => '?').join(', ');
        const compRes = await env.DB.prepare(
          `SELECT id, name, presentation, price, cost_price, stock, active, kit_items_json FROM products WHERE id IN (${compPh})`
        ).bind(...compArr).all();
        dbProducts.push(...(compRes.results || []));
      }
    } catch (err) {
      return jsonResponse({ ok: false, error: 'Error consultando inventario en D1: ' + err.message }, 500);
    }
  } else {
    dbProducts = DEFAULT_CATALOG;
  }

  const dbMap = new Map(dbProducts.map((p) => [p.id, p]));

  // 3. Validar existencia, estado activo y stock físico real (acumulando unidades directas + componentes de combos/six-packs)
  const orderItems = [];
  const physicalDeductionsMap = new Map(); // productId -> { qty, isComboPart, comboNames: [] }

  for (const item of items) {
    const dbProd = dbMap.get(item.id);
    if (!dbProd || dbProd.active === 0) {
      return jsonResponse({ ok: false, error: `Producto no disponible: ${item.name || item.id}` }, 400);
    }
    const requestedQty = Number(item.quantity) || 1;
    const kitItems = parseKitItems(dbProd.kit_items_json);
    let unitCost = Math.max(0, Number(dbProd.cost_price ?? 0));

    if (kitItems.length > 0) {
      let kitCostCalc = 0;
      for (const comp of kitItems) {
        const compProd = dbMap.get(comp.product_id);
        if (!compProd) {
          return jsonResponse({ ok: false, error: `Componente "${comp.name}" del combo "${dbProd.name}" no existe en catálogo.` }, 400);
        }
        const neededUnits = comp.qty * requestedQty;
        const prevDed = physicalDeductionsMap.get(comp.product_id) || { qty: 0, reasons: [] };
        prevDed.qty += neededUnits;
        prevDed.reasons.push({ type: 'combo_componente', qty: neededUnits, label: `${requestedQty}x ${dbProd.name}` });
        physicalDeductionsMap.set(comp.product_id, prevDed);
        kitCostCalc += comp.qty * Math.max(0, Number(compProd.cost_price ?? 0));
      }
      if (unitCost === 0 && kitCostCalc > 0) unitCost = Math.round(kitCostCalc);
    } else {
      const prevDed = physicalDeductionsMap.get(dbProd.id) || { qty: 0, reasons: [] };
      prevDed.qty += requestedQty;
      prevDed.reasons.push({ type: 'venta', qty: requestedQty, label: dbProd.name });
      physicalDeductionsMap.set(dbProd.id, prevDed);
    }

    const unitPrice = Number(dbProd.price) || 0;
    orderItems.push({
      id: dbProd.id,
      name: dbProd.name,
      unitPrice,
      unitCost,
      isKit: kitItems.length > 0,
      quantity: requestedQty,
      detail: dbProd.presentation || item.presentation || '',
    });
  }

  // Verificar que el stock físico disponible cubra la demanda acumulada
  for (const [physId, dedInfo] of physicalDeductionsMap.entries()) {
    const physProd = dbMap.get(physId);
    const avail = Number(physProd?.stock ?? 0);
    if (avail < dedInfo.qty) {
      return jsonResponse(
        {
          ok: false,
          error: `Stock insuficiente para ${physProd?.name || physId}. Disponible en bodega: ${avail}, requerido: ${dedInfo.qty}`,
        },
        400
      );
    }
  }

  // 4. Recalcular subtotales y total exclusivamente en el backend
  const itemsSubtotal = orderItems.reduce(
    (acc, item) => acc + item.unitPrice * item.quantity,
    0
  );
  const effectiveDeliveryFee = isNoDelivery ? 0 : Number(deliveryFee || 0);
  const appliedDiscount = Math.min(itemsSubtotal, Math.max(0, Number(discountAmount || 0)));
  const totalOrderCost = Math.max(0, itemsSubtotal - appliedDiscount + effectiveDeliveryFee + Number(tips || 0));

  const prefix = orderType === 'pos_counter' ? 'POS' : orderType === 'pickup' ? 'RET' : 'MUC';
  const orderNumber = `${prefix}-${Date.now().toString().slice(-6)}`;
  const bogotaNow = getBogotaNowTimestamp();
  const { date: expectedDeliveryDate, time: expectedDeliveryTime } = formatBogotaDateAndTime(
    isNoDelivery ? 5 : 35
  );

  // Verificar turno activo y aplicar guardrail si la venta se origina en la interfaz humana del POS
  let activeShiftId = null;
  if (env && env.DB) {
    try {
      const openShift = await env.DB.prepare("SELECT id FROM cash_shifts WHERE status = 'open' ORDER BY id DESC LIMIT 1").first();
      if (openShift && openShift.id) {
        activeShiftId = Number(openShift.id);
      } else if (fromPos && Number(storeSettings.require_open_shift) === 1) {
        return jsonResponse(
          {
            ok: false,
            code: 'SHIFT_REQUIRED',
            error: 'Debe abrir un turno de caja con la base inicial antes de cobrar ventas en el POS.',
          },
          409
        );
      }
    } catch {}
  }

  // Validar cupo de cartera y vincular cliente en ventas A CRÉDITO
  if (paymentMethod === 'credito' && env && env.DB) {
    const cleanDoc = String(customerDoc || '').trim();
    const cleanPhone10 = String(resolvedPhone || '').replace(/\D/g, '').slice(-10);
    let custRecord = null;
    try {
      if (cleanDoc) {
        custRecord = await env.DB.prepare('SELECT * FROM customers WHERE doc_number = ? LIMIT 1').bind(cleanDoc).first();
      }
      if (!custRecord && cleanPhone10.length >= 7) {
        custRecord = await env.DB.prepare('SELECT * FROM customers WHERE phone LIKE ? LIMIT 1').bind(`%${cleanPhone10}`).first();
      }

      if (custRecord) {
        const creditLimit = Math.max(0, Number(custRecord.credit_limit || 0));
        if (creditLimit > 0 && !isAdminUser(sessionUser)) {
          const legacyDebt = Math.max(0, Number(custRecord.current_debt || 0));
          const pendingRes = await env.DB.prepare(
            "SELECT COALESCE(SUM(total), 0) as pending_sum FROM orders WHERE payment_method = 'credito' AND payment_status = 'pending' AND (customer_doc = ? OR customer_phone LIKE ?)"
          ).bind(custRecord.doc_number, `%${cleanPhone10 || custRecord.phone}`).first();
          const pendingOrdersDebt = Math.max(0, Number(pendingRes?.pending_sum || 0));
          const projectedDebt = legacyDebt + pendingOrdersDebt + totalOrderCost;
          if (projectedDebt > creditLimit) {
            const available = Math.max(0, creditLimit - (legacyDebt + pendingOrdersDebt));
            return jsonResponse(
              {
                ok: false,
                error: `El cliente ${custRecord.name} supera su cupo de crédito (${creditLimit.toLocaleString('es-CO')}). Cupo disponible: $${available.toLocaleString('es-CO')}.`,
              },
              400
            );
          }
        }
      } else if (cleanDoc || cleanPhone10.length >= 7) {
        const docToSave = cleanDoc || cleanPhone10;
        await env.DB.prepare(
          `INSERT OR IGNORE INTO customers (doc_type, doc_number, name, phone, address, current_debt)
           VALUES ('CC', ?, ?, ?, ?, 0)`
        ).bind(docToSave, resolvedName, resolvedPhone, isNoDelivery ? '' : resolvedAddress).run();
      }
    } catch (err) {
      console.error('Error validando cartera cliente:', err);
    }
  }

  const storeAddr = storeSettings.store_address || STORE_CONFIG.address;
  const fullAddress = isNoDelivery
    ? `MOSTRADOR LOCAL · ${storeAddr}`
    : neighborhood
    ? `${resolvedAddress}, Barrio ${neighborhood.trim()}, Santa Marta, Magdalena, Colombia`
    : `${resolvedAddress}, Santa Marta, Magdalena, Colombia`;

  let targetCarrierId = requestedCarrierId ? Number(requestedCarrierId) : FALLBACK_CARRIER_ID;
  let targetCarrierName = 'Motorizado Mucadele';

  if (env && env.DB) {
    try {
      if (!requestedCarrierId) {
        const defCarrier = await env.DB.prepare('SELECT id, name FROM carriers WHERE is_default = 1 LIMIT 1').first();
        if (defCarrier && defCarrier.id) {
          targetCarrierId = Number(defCarrier.id);
          targetCarrierName = defCarrier.name;
        }
      } else {
        const selCarrier = await env.DB.prepare('SELECT id, name FROM carriers WHERE id = ? LIMIT 1')
          .bind(targetCarrierId)
          .first();
        if (selCarrier && selCarrier.name) {
          targetCarrierName = selCarrier.name;
        }
      }
    } catch {}
  }

  let paymentLabel = 'Efectivo';
  if (paymentMethod === 'tarjeta_credito') paymentLabel = 'Tarjeta de Crédito (Datáfono)';
  else if (paymentMethod === 'tarjeta_debito') paymentLabel = 'Tarjeta Débito (Datáfono)';
  else if (paymentMethod === 'transferencia') paymentLabel = `Transferencia ${paymentDetails?.reference ? `[Ref: ${paymentDetails.reference}]` : ''}`.trim();
  else if (paymentMethod === 'combinado') paymentLabel = 'Pago Combinado';
  else if (paymentMethod === 'credito') paymentLabel = `A CRÉDITO [PENDIENTE] · Doc/Tel: ${customerDoc || resolvedPhone}`;
  else if (paymentMethod === 'otros') paymentLabel = `Otros: ${paymentDetails?.concept || 'Varios'}`;

  // Enriquecer paymentDetails con descuento autorizado e instrucciones de pago/vueltos
  const enrichedPaymentDetails = typeof paymentDetails === 'object' && paymentDetails !== null ? { ...paymentDetails } : {};
  if (deliveryInstruction && String(deliveryInstruction).trim()) {
    enrichedPaymentDetails.deliveryInstruction = String(deliveryInstruction).trim();
  }
  if (appliedDiscount > 0) {
    enrichedPaymentDetails.discount = {
      amount: appliedDiscount,
      ...(discountDetails && typeof discountDetails === 'object' ? discountDetails : {}),
    };
  }

  // Determinar si el motorizado lleva efectivo por entregar a la caja
  let hasCashInOrder = paymentMethod === 'efectivo';
  if (paymentMethod === 'combinado' && Array.isArray(enrichedPaymentDetails.split)) {
    hasCashInOrder = enrichedPaymentDetails.split.some((s) => s.method === 'efectivo' && Number(s.amount) > 0);
  }
  const driverCashStatus = !isNoDelivery && orderType === 'delivery' && hasCashInOrder ? 'pending_driver' : 'na';

  // Función auxiliar para descontar stock físico real (incluyendo recetas de combos/kits) y registrar Kardex
  async function deductStockAndTriggerReorder() {
    if (env && env.DB) {
      try {
        const updateStatements = [];
        const kardexEntries = [];
        const affectedPhysicalIds = [];

        for (const [physId, dedInfo] of physicalDeductionsMap.entries()) {
          const physProd = dbMap.get(physId);
          if (!physProd) continue;
          const prevStock = Number(physProd.stock ?? 0);
          const nextStock = Math.max(0, prevStock - dedInfo.qty);
          affectedPhysicalIds.push(physId);

          updateStatements.push(
            env.DB.prepare('UPDATE products SET stock = stock - ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?').bind(
              dedInfo.qty,
              physId
            )
          );

          const isCombo = dedInfo.reasons.some((r) => r.type === 'combo_componente');
          const reasonDetail = dedInfo.reasons.map((r) => r.label).join(' + ');
          kardexEntries.push({
            product_id: physId,
            product_name: physProd.name,
            movement_type: isCombo ? 'combo_componente' : 'venta',
            quantity_delta: -dedInfo.qty,
            previous_stock: prevStock,
            new_stock: nextStock,
            unit_cost: Number(physProd.cost_price ?? 0),
            reference: `Orden #${orderNumber}${isCombo ? ' (' + reasonDetail + ')' : ''}`,
            created_by: sessionUser?.username || (orderType === 'pos_counter' ? 'pos' : 'tienda_web'),
            created_at: bogotaNow,
          });
        }

        if (updateStatements.length > 0) {
          await env.DB.batch(updateStatements);
        }
        await recordInventoryMovements(env, kardexEntries);
        await checkAndTriggerAutoReorder(env, affectedPhysicalIds);
      } catch (err) {
        console.error('Error descontando stock en D1:', err);
      }
    } else {
      for (const [physId, dedInfo] of physicalDeductionsMap.entries()) {
        const p = dbMap.get(physId);
        if (p) p.stock = Math.max(0, p.stock - dedInfo.qty);
      }
    }
  }

  // Compuerta de control de riesgo: NUNCA enviar automáticamente a Shipday ventas de mostrador,
  // retiros en tienda ni pedidos web nuevos (deben ser aprobados / validados en caja POS primero).
  const isWebDelivery = !fromPos && orderType === 'delivery';
  const shouldSendToShipday =
    !isWebDelivery &&
    !skipShipday &&
    !isNoDelivery &&
    Number(storeSettings.shipday_enabled) === 1 &&
    Boolean(env && env.SHIPDAY_API_KEY);

  if (!shouldSendToShipday) {
    await deductStockAndTriggerReorder();
    const localState =
      orderType === 'pos_counter'
        ? 'COMPLETED_AT_COUNTER'
        : orderType === 'pickup'
        ? 'READY_TO_PICKUP'
        : isWebDelivery
        ? paymentMethod === 'transferencia'
          ? 'PENDING_PAYMENT'
          : 'PENDING_APPROVAL'
        : 'PENDING_DISPATCH';
    const effectivePaymentStatus = isWebDelivery ? 'pending' : paymentStatus;
    const effectiveDriverCashStatus = isWebDelivery ? 'na' : driverCashStatus;
    const deliveredAt = orderType === 'pos_counter' ? bogotaNow : null;

    if (env && env.DB) {
      try {
        await env.DB.prepare(
          `INSERT INTO orders (order_number, shipday_order_id, order_type, customer_name, customer_phone, customer_address, payment_method, subtotal, delivery_fee, total, carrier_id, carrier_name, tracking_link, items_json, created_at, payment_status, payment_details, customer_doc, order_state, delivered_at, shift_id, driver_cash_status)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        )
          .bind(
            orderNumber,
            null,
            orderType,
            resolvedName,
            resolvedPhone,
            fullAddress,
            paymentMethod,
            itemsSubtotal,
            effectiveDeliveryFee,
            totalOrderCost,
            null,
            null,
            null,
            JSON.stringify(orderItems),
            bogotaNow,
            effectivePaymentStatus,
            JSON.stringify(enrichedPaymentDetails),
            String(customerDoc || '').trim(),
            localState,
            deliveredAt,
            activeShiftId,
            effectiveDriverCashStatus
          )
          .run();
      } catch (err) {
        console.error('Error guardando orden local en D1:', err);
      }
    }

    return jsonResponse({
      ok: true,
      orderId: null,
      orderNumber,
      orderType,
      assigned: false,
      assignedCarrierId: null,
      assignedCarrierName: null,
      orderState: localState,
      trackingLink: null,
      totalOrderCost,
      deliveryFee: effectiveDeliveryFee,
      createdAt: bogotaNow,
      expectedDeliveryDate,
      expectedDeliveryTime,
      customerAddress: fullAddress,
      paymentMethod,
      paymentStatus: effectivePaymentStatus,
      paymentDetails: enrichedPaymentDetails,
      paymentInfo: {
        storeName: storeSettings.store_name || 'Mucadele Licores',
        nequiNumber: storeSettings.nequi_number || '',
        daviplataNumber: storeSettings.daviplata_number || '',
        bankAccountInfo: storeSettings.bank_account_info || '',
      },
      customerDoc,
      shiftId: activeShiftId,
      items: orderItems,
    });
  }

  const modeTag =
    orderType === 'pickup'
      ? '[RECOGER EN LOCAL - SIN DOMICILIO]'
      : orderType === 'pos_counter'
      ? '[VENTA EN MOSTRADOR POS - SIN DOMICILIO]'
      : '[DOMICILIO EXPRESS]';

  const combinedInstructions = [
    modeTag,
    `Pago: ${paymentLabel} | Total COP $${totalOrderCost.toLocaleString('es-CO')}`,
    deliveryInstruction ? `Nota: ${deliveryInstruction.trim()}` : '',
    'Verificar mayoría de edad (+18).',
  ]
    .filter(Boolean)
    .join(' · ');

  const shipdayPayload = {
    orderNumber,
    customerName: resolvedName,
    customerAddress: fullAddress,
    customerEmail: (customerEmail || 'cliente@mucadele.com').trim(),
    customerPhoneNumber: normalizeColombianPhone(resolvedPhone),
    restaurantName: STORE_CONFIG.name,
    restaurantAddress: STORE_CONFIG.address,
    restaurantPhoneNumber: STORE_CONFIG.phoneNumber,
    pickupLatitude: STORE_CONFIG.latitude,
    pickupLongitude: STORE_CONFIG.longitude,
    expectedDeliveryDate,
    expectedDeliveryTime,
    deliveryInstruction: combinedInstructions,
    orderItem: orderItems.map((it) => ({
      name: it.name,
      unitPrice: it.unitPrice,
      quantity: it.quantity,
    })),
    totalOrderCost,
    deliveryFee: effectiveDeliveryFee,
    tips: Number(tips || 0),
    tax: 0,
    discountAmount: 0,
    paymentMethod: paymentMethod === 'efectivo' ? 'cash' : 'credit_card',
  };

  try {
    const insertResp = await fetch(`${SHIPDAY_API_URL}/orders`, {
      method: 'POST',
      headers,
      body: JSON.stringify(shipdayPayload),
    });

    const insertData = await insertResp.json().catch(() => ({}));
    if (!insertResp.ok || insertData.success === false) {
      // Resiliencia operativa: si Shipday falla o agota cuota en un domicilio, NO perder la venta
      await deductStockAndTriggerReorder();
      if (env && env.DB) {
        await env.DB.prepare(
          `INSERT INTO orders (order_number, shipday_order_id, order_type, customer_name, customer_phone, customer_address, payment_method, subtotal, delivery_fee, total, carrier_id, carrier_name, tracking_link, items_json, created_at, payment_status, payment_details, customer_doc, order_state, shift_id, driver_cash_status)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'PENDING_DISPATCH', ?, ?)`
        ).bind(
          orderNumber,
          null,
          orderType,
          resolvedName,
          resolvedPhone,
          fullAddress,
          paymentMethod,
          itemsSubtotal,
          effectiveDeliveryFee,
          totalOrderCost,
          null,
          null,
          null,
          JSON.stringify(orderItems),
          bogotaNow,
          paymentStatus,
          JSON.stringify(enrichedPaymentDetails),
          String(customerDoc || '').trim(),
          activeShiftId,
          driverCashStatus
        ).run();
      }
      return jsonResponse({
        ok: true,
        orderId: null,
        orderNumber,
        orderType,
        assigned: false,
        assignedCarrierId: null,
        assignedCarrierName: null,
        orderState: 'PENDING_DISPATCH',
        trackingLink: null,
        totalOrderCost,
        deliveryFee: effectiveDeliveryFee,
        createdAt: bogotaNow,
        expectedDeliveryDate,
        expectedDeliveryTime,
        customerAddress: fullAddress,
        paymentMethod,
        paymentStatus,
        paymentDetails,
        customerDoc,
        shiftId: activeShiftId,
        shipdayWarning: insertData.response || 'Pedido guardado en el sistema local; despacho GPS pendiente por conexión Shipday.',
        items: orderItems,
      });
    }

    // Orden confirmada en Shipday: descontar stock atómicamente en D1
    await deductStockAndTriggerReorder();

    const orderId = insertData.orderId;
    let assigned = false;
    let assignedDriverName = null;

    const shouldAssignDriver = !isNoDelivery && autoAssignDriver && orderId;
    if (shouldAssignDriver) {
      const assignResp = await fetch(
        `${SHIPDAY_API_URL}/orders/assign/${orderId}/${targetCarrierId}`,
        {
          method: 'PUT',
          headers,
        }
      );
      if (assignResp.ok) {
        assigned = true;
        assignedDriverName = targetCarrierName;
      }
    }

    let trackingLink = null;
    let orderState = isNoDelivery
      ? 'PICKUP_AT_STORE'
      : assigned
      ? 'ASSIGNED'
      : 'NOT_ASSIGNED';

    if (!isNoDelivery) {
      try {
        const detailResp = await fetch(
          `${SHIPDAY_API_URL}/orders/${encodeURIComponent(orderNumber)}`,
          { headers }
        );
        if (detailResp.ok) {
          const detailJson = await detailResp.json();
          if (Array.isArray(detailJson) && detailJson.length > 0) {
            trackingLink = detailJson[0].trackingLink || null;
            orderState = detailJson[0]?.orderStatus?.orderState || orderState;
          }
        }
      } catch {}
    }

    if (env && env.DB) {
      try {
        await env.DB.prepare(
          `INSERT INTO orders (order_number, shipday_order_id, order_type, customer_name, customer_phone, customer_address, payment_method, subtotal, delivery_fee, total, carrier_id, carrier_name, tracking_link, items_json, created_at, payment_status, payment_details, customer_doc, order_state, shift_id, driver_cash_status)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        )
          .bind(
            orderNumber,
            orderId || null,
            orderType,
            resolvedName,
            resolvedPhone,
            fullAddress,
            paymentMethod,
            itemsSubtotal,
            effectiveDeliveryFee,
            totalOrderCost,
            assigned ? targetCarrierId : null,
            assignedDriverName,
            trackingLink,
            JSON.stringify(orderItems),
            bogotaNow,
            paymentStatus,
            JSON.stringify(enrichedPaymentDetails),
            String(customerDoc || '').trim(),
            orderState,
            activeShiftId,
            driverCashStatus
          )
          .run();
      } catch (err) {
        console.error('Error guardando orden en D1 (con Shipday):', err);
      }
    }

    return jsonResponse({
      ok: true,
      orderId,
      orderNumber,
      orderType,
      assigned,
      assignedCarrierId: assigned ? targetCarrierId : null,
      assignedCarrierName: assignedDriverName,
      orderState,
      trackingLink,
      totalOrderCost,
      deliveryFee: effectiveDeliveryFee,
      expectedDeliveryDate,
      expectedDeliveryTime,
      customerAddress: fullAddress,
      paymentMethod,
      paymentStatus,
      paymentDetails,
      customerDoc,
      items: orderItems,
    });
  } catch (err) {
    return jsonResponse(
      { ok: false, error: err.message || 'Error interno procesando el pedido.' },
      500
    );
  }
}

// --- Cotizador Geodésico y Vial para Domicilios en Santa Marta ---
function calculateHaversineDistanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371; // Radio de la Tierra en km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function estimateSantaMartaDeliveryFee(deliveryLat, deliveryLng) {
  // Coordenadas oficiales de Mucadele Licores (Calle 11 # 24-36, Santa Marta)
  const storeLat = STORE_CONFIG.latitude || 11.24383;
  const storeLng = STORE_CONFIG.longitude || -74.186437;

  // Bounding box metropolitano de Santa Marta
  const inMetroArea = deliveryLat >= 11.05 && deliveryLat <= 11.35 && deliveryLng >= -74.30 && deliveryLng <= -74.10;
  if (!inMetroArea) {
    return {
      straight_distance_km: 0,
      road_distance_km: 0,
      base_fare: 6000,
      extra_km_fare: 0,
      tech_fee: 0,
      total_fare: 6000,
      note: 'Tarifa plana de zona estándar Santa Marta.',
    };
  }

  const straightDist = calculateHaversineDistanceKm(storeLat, storeLng, deliveryLat, deliveryLng);
  // Factor vial 1.35x para recorrido vehicular en Santa Marta
  const roadDist = straightDist * 1.35;

  const baseFare = 5000;
  const baseKm = 2.0;
  const pricePerKm = 1380;
  const techFee = 600;

  let extraFare = 0;
  if (roadDist > baseKm) {
    extraFare = (roadDist - baseKm) * pricePerKm;
  }

  const rawFare = baseFare + extraFare + techFee;
  // Redondeo comercial al alza a múltiplos de $500 COP
  const totalFare = Math.max(6000, Math.ceil(rawFare / 500) * 500);

  return {
    straight_distance_km: Number(straightDist.toFixed(2)),
    road_distance_km: Number(roadDist.toFixed(2)),
    base_fare: baseFare,
    extra_km_fare: Math.round(extraFare),
    tech_fee: techFee,
    total_fare: totalFare,
  };
}

async function handleShippingEstimate(request, env) {
  const url = new URL(request.url);
  const latStr = url.searchParams.get('lat');
  const lngStr = url.searchParams.get('lng');

  if (!latStr || !lngStr) {
    return jsonResponse({
      ok: true,
      estimate: {
        road_distance_km: 0,
        total_fare: 6000,
        note: 'Tarifa base estándar de domicilio ($6.000 COP).',
      },
    });
  }

  const lat = parseFloat(latStr);
  const lng = parseFloat(lngStr);

  if (isNaN(lat) || isNaN(lng)) {
    return jsonResponse({ ok: false, error: 'Coordenadas geográficas inválidas.' }, 400);
  }

  const estimate = estimateSantaMartaDeliveryFee(lat, lng);
  return jsonResponse({ ok: true, estimate });
}

// --- Acciones Rápidas de Despacho Shipday (/api/admin/orders/*) ---
async function handleShipdayOrderActions(request, env) {
  const user = await verifySession(request, env);
  if (!user) return jsonResponse({ ok: false, error: 'No autorizado.' }, 401);

  const url = new URL(request.url);
  const path = url.pathname;
  const headers = getShipdayHeaders(env);

  if (request.method !== 'POST') {
    return jsonResponse({ ok: false, error: 'Método no permitido.' }, 405);
  }

  let body = {};
  try {
    body = await request.json();
  } catch {}

  // 0. Eliminar pedido (exclusivo superadmin — pruebas o registros erróneos) (/api/admin/orders/delete)
  if (path === '/api/admin/orders/delete') {
    if (!isAdminUser(user)) {
      return jsonResponse({ ok: false, error: 'Solo el superadmin puede eliminar pedidos.' }, 403);
    }
    const orderNumber = String(body.order_number || body.orderNumber || '').trim();
    const restoreStock = body.restore_stock !== false;
    if (!orderNumber) {
      return jsonResponse({ ok: false, error: 'order_number es obligatorio.' }, 400);
    }
    if (!env || !env.DB) {
      return jsonResponse({ ok: false, error: 'Base de datos D1 no disponible.' }, 500);
    }

    const ord = await env.DB.prepare('SELECT * FROM orders WHERE order_number = ? LIMIT 1').bind(orderNumber).first();
    if (!ord) {
      return jsonResponse({ ok: false, error: 'Pedido no encontrado.' }, 404);
    }

    const stmts = [];
    if (restoreStock && ord.order_state !== 'CANCELLED') {
      let items = [];
      try { items = JSON.parse(ord.items_json || '[]'); } catch {}
      const ids = items.map((i) => i.id).filter(Boolean);
      if (ids.length > 0) {
        const ph = ids.map(() => '?').join(', ');
        const prodRes = await env.DB.prepare(`SELECT id, stock, kit_items_json FROM products WHERE id IN (${ph})`)
          .bind(...ids)
          .all();
        const prodMap = new Map((prodRes.results || []).map((p) => [p.id, p]));
        const restoreMap = new Map();
        for (const it of items) {
          const p = prodMap.get(it.id);
          const qty = Number(it.quantity || 0);
          if (!p || qty <= 0) continue;
          const kit = parseKitItems(p.kit_items_json);
          if (kit.length > 0) {
            for (const c of kit) {
              restoreMap.set(c.product_id, (restoreMap.get(c.product_id) || 0) + qty * Number(c.qty || 1));
            }
          } else {
            restoreMap.set(p.id, (restoreMap.get(p.id) || 0) + qty);
          }
        }
        for (const [physId, addQty] of restoreMap.entries()) {
          stmts.push(
            env.DB.prepare('UPDATE products SET stock = stock + ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?').bind(addQty, physId)
          );
        }
      }
    }

    stmts.push(env.DB.prepare('DELETE FROM orders WHERE order_number = ?').bind(orderNumber));
    await env.DB.batch(stmts);

    if (ord.shipday_order_id && env.SHIPDAY_API_KEY) {
      try {
        await fetch(`${SHIPDAY_API_URL}/orders/${encodeURIComponent(ord.shipday_order_id)}`, {
          method: 'DELETE',
          headers,
        });
      } catch {}
    }

    return jsonResponse({
      ok: true,
      order_number: orderNumber,
      restored_stock: restoreStock && ord.order_state !== 'CANCELLED',
      message: `Pedido #${orderNumber} eliminado correctamente.`,
    });
  }

  // 1. Marcar pedido listo para recoger (/api/admin/orders/ready-to-pickup)
  if (path === '/api/admin/orders/ready-to-pickup') {
    const orderId = body.order_id || body.orderId;
    if (!orderId) {
      return jsonResponse({ ok: false, error: 'order_id es obligatorio.' }, 400);
    }

    try {
      const resp = await fetch(`${SHIPDAY_API_URL}/orders/ready-to-pickup/${encodeURIComponent(orderId)}`, {
        method: 'POST',
        headers,
      });

      if (!resp.ok) {
        const errText = await resp.text().catch(() => '');
        return jsonResponse({ ok: false, error: `Shipday error: ${resp.status} ${errText}` }, resp.status);
      }

      if (env && env.DB) {
        await env.DB.prepare(
          "UPDATE orders SET order_state = 'READY_TO_PICKUP' WHERE shipday_order_id = ?"
        ).bind(Number(orderId)).run().catch(() => {});
      }

      return jsonResponse({ ok: true, message: 'Pedido marcado como LISTO PARA RECOGER en Shipday.' });
    } catch (err) {
      return jsonResponse({ ok: false, error: 'Error comunicando con Shipday: ' + err.message }, 500);
    }
  }

  // 2. Asignar domiciliario a la orden (/api/admin/orders/assign)
  if (path === '/api/admin/orders/assign') {
    const orderId = body.order_id || body.orderId;
    const carrierId = body.carrier_id || body.carrierId;
    const carrierName = (body.carrier_name || 'Motorizado Asignado').trim();

    if (!orderId || !carrierId) {
      return jsonResponse({ ok: false, error: 'order_id y carrier_id son obligatorios.' }, 400);
    }

    try {
      const resp = await fetch(`${SHIPDAY_API_URL}/orders/assign/${encodeURIComponent(orderId)}/${encodeURIComponent(carrierId)}`, {
        method: 'PUT',
        headers,
      });

      if (!resp.ok) {
        const errText = await resp.text().catch(() => '');
        return jsonResponse({ ok: false, error: `Shipday error: ${resp.status} ${errText}` }, resp.status);
      }

      if (env && env.DB) {
        await env.DB.prepare(
          "UPDATE orders SET carrier_id = ?, carrier_name = ?, order_state = 'ASSIGNED' WHERE shipday_order_id = ?"
        ).bind(Number(carrierId), carrierName, Number(orderId)).run().catch(() => {});
      }

      return jsonResponse({ ok: true, message: `Orden asignada exitosamente a ${carrierName}.` });
    } catch (err) {
      return jsonResponse({ ok: false, error: 'Error asignando motorizado en Shipday: ' + err.message }, 500);
    }
  }

  // 3. Desasignar domiciliario (/api/admin/orders/unassign)
  if (path === '/api/admin/orders/unassign') {
    const orderId = body.order_id || body.orderId;
    if (!orderId) {
      return jsonResponse({ ok: false, error: 'order_id es obligatorio.' }, 400);
    }

    try {
      const resp = await fetch(`${SHIPDAY_API_URL}/orders/unassign/${encodeURIComponent(orderId)}`, {
        method: 'PUT',
        headers,
      });

      if (!resp.ok) {
        const errText = await resp.text().catch(() => '');
        return jsonResponse({ ok: false, error: `Shipday error: ${resp.status} ${errText}` }, resp.status);
      }

      if (env && env.DB) {
        await env.DB.prepare(
          "UPDATE orders SET carrier_id = NULL, carrier_name = NULL, order_state = 'NOT_ASSIGNED' WHERE shipday_order_id = ?"
        ).bind(Number(orderId)).run().catch(() => {});
      }

      return jsonResponse({ ok: true, message: 'Domiciliario desasignado de la orden.' });
    } catch (err) {
      return jsonResponse({ ok: false, error: 'Error desasignando en Shipday: ' + err.message }, 500);
    }
  }

  return jsonResponse({ ok: false, error: 'Acción de despacho no reconocida.' }, 404);
}

// --- Receptor Webhook de Shipday (/api/webhooks/shipday) ---
async function handleShipdayWebhook(request, env) {
  if (request.method !== 'POST') {
    return jsonResponse({ ok: false, error: 'Método no permitido.' }, 405);
  }

  let event = {};
  try {
    event = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'Payload JSON inválido.' }, 400);
  }

  const orderId = event.orderId || event.order_id;
  const orderNumber = event.orderNumber || event.order_number;
  const status = (event.orderStatus || event.status || event.event || '').toUpperCase();
  const carrier = event.carrier || {};
  const carrierId = carrier.id ? Number(carrier.id) : null;
  const carrierName = carrier.name || null;

  if (!orderId && !orderNumber) {
    return jsonResponse({ ok: true, ignored: true, reason: 'Sin identificador de orden' });
  }

  if (env && env.DB) {
    try {
      let isDelivered = status.includes('DELIVERED');
      if (isDelivered) {
        await env.DB.prepare(
          `UPDATE orders 
           SET order_state = ?, 
               delivered_at = CURRENT_TIMESTAMP,
               carrier_id = COALESCE(?, carrier_id),
               carrier_name = COALESCE(?, carrier_name)
           WHERE order_number = ? OR shipday_order_id = ?`
        ).bind(status, carrierId, carrierName, orderNumber || '', Number(orderId) || 0).run();
      } else {
        await env.DB.prepare(
          `UPDATE orders 
           SET order_state = ?,
               carrier_id = COALESCE(?, carrier_id),
               carrier_name = COALESCE(?, carrier_name)
           WHERE order_number = ? OR shipday_order_id = ?`
        ).bind(status, carrierId, carrierName, orderNumber || '', Number(orderId) || 0).run();
      }
    } catch (err) {
      console.error('Error procesando webhook Shipday en D1:', err);
    }
  }

  return jsonResponse({ ok: true, received: true, status });
}

// ============================================================================
// SUBSISTEMA DE FACTURACIÓN ELECTRÓNICA DIAN UBL 2.1 (SOFTWARE PROPIO)
// ============================================================================

/**
 * Calcula el Código Único de Factura Electrónica (CUFE) según Anexo Técnico 1.9 DIAN.
 * Algoritmo: SHA-384
 * CUFE = SHA-384(NumFac + FecFac + HorFac + ValFac + CodImp1 + ValImp1 + CodImp2 + ValImp2 + CodImp3 + ValImp3 + ValTot + NitOfe + NumAdq + ClTec + TipoAmb)
 */
async function calculateCUFE({
  numFac,
  fecFac,
  horFac,
  valFac,
  codImp1 = '01',
  valImp1 = 0,
  codImp2 = '04',
  valImp2 = 0,
  codImp3 = '03',
  valImp3 = 0,
  valTot,
  nitOfe,
  numAdq,
  clTec,
  tipoAmb = '2',
}) {
  const vFac = Number(valFac || 0).toFixed(2);
  const vImp1 = Number(valImp1 || 0).toFixed(2);
  const vImp2 = Number(valImp2 || 0).toFixed(2);
  const vImp3 = Number(valImp3 || 0).toFixed(2);
  const vTot = Number(valTot || 0).toFixed(2);

  const raw = `${numFac}${fecFac}${horFac}${vFac}${codImp1}${vImp1}${codImp2}${vImp2}${codImp3}${vImp3}${vTot}${nitOfe}${numAdq}${clTec}${tipoAmb}`;
  const enc = new TextEncoder();
  const digest = await crypto.subtle.digest('SHA-384', enc.encode(raw));
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

/**
 * Calcula el SoftwareSecurityCode según Anexo Técnico 1.9 DIAN.
 * Algoritmo: SHA-384(SoftwareID + Pin + NumFac)
 */
async function calculateSoftwareSecurityCode(softwareId, pin, numFac) {
  const raw = `${softwareId}${pin}${numFac}`;
  const enc = new TextEncoder();
  const digest = await crypto.subtle.digest('SHA-384', enc.encode(raw));
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

/**
 * Genera la cadena de datos estandarizada para el código QR DIAN.
 */
function buildDIANQRCode({
  numFac,
  fecFac,
  horFac,
  nitOfe,
  numAdq,
  valFac,
  valIva = 0,
  valOtroImp = 0,
  valTot,
  cufe,
}) {
  const vFac = Number(valFac || 0).toFixed(2);
  const vIva = Number(valIva || 0).toFixed(2);
  const vOtro = Number(valOtroImp || 0).toFixed(2);
  const vTot = Number(valTot || 0).toFixed(2);
  return `NumFac: ${numFac}\nFecFac: ${fecFac}\nHorFac: ${horFac}\nNitFac: ${nitOfe}\nDocAdq: ${numAdq}\nValFac: ${vFac}\nValIva: ${vIva}\nValOtroImp: ${vOtro}\nValTotal: ${vTot}\nCUFE: ${cufe}\nQRCode: https://catalogo-vpfe.dian.gov.co/document/searchqr?documentkey=${cufe}`;
}

/**
 * Construye el documento XML UBL 2.1 canónico de la DIAN conforme al Anexo Técnico 1.9
 */
function buildUBL21InvoiceXML({ config, invoice, items, customer, securityCode }) {
  const numFac = `${invoice.prefix}${invoice.consecutive}`;
  const valFac = Number(invoice.subtotal).toFixed(2);
  const valIva = Number(invoice.tax_iva || 0).toFixed(2);
  const valTot = Number(invoice.total).toFixed(2);

  const escapeXml = (str) =>
    String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');

  const lineItemsXml = (items || []).map((item, idx) => {
    const lineNum = idx + 1;
    const qty = Number(item.quantity || 1).toFixed(2);
    const unitPrice = Number(item.price || item.unit_price || 0).toFixed(2);
    const lineTotal = (Number(qty) * Number(unitPrice)).toFixed(2);
    const itemName = escapeXml(item.name || item.product_name || `Producto #${lineNum}`);
    const itemCode = escapeXml(item.id || item.product_id || `ITEM-${lineNum}`);

    return `  <cac:InvoiceLine>
    <cbc:ID>${lineNum}</cbc:ID>
    <cbc:InvoicedQuantity unitCode="EA">${qty}</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="COP">${lineTotal}</cbc:LineExtensionAmount>
    <cac:TaxTotal>
      <cbc:TaxAmount currencyID="COP">0.00</cbc:TaxAmount>
      <cac:TaxSubtotal>
        <cbc:TaxableAmount currencyID="COP">${lineTotal}</cbc:TaxableAmount>
        <cbc:TaxAmount currencyID="COP">0.00</cbc:TaxAmount>
        <cac:TaxCategory>
          <cbc:Percent>0.00</cbc:Percent>
          <cac:TaxScheme>
            <cbc:ID>01</cbc:ID>
            <cbc:Name>IVA</cbc:Name>
          </cac:TaxScheme>
        </cac:TaxCategory>
      </cac:TaxSubtotal>
    </cac:TaxTotal>
    <cac:Item>
      <cbc:Description>${itemName}</cbc:Description>
      <cac:SellersItemIdentification>
        <cbc:ID>${itemCode}</cbc:ID>
      </cac:SellersItemIdentification>
      <cac:StandardItemIdentification>
        <cbc:ID schemeID="999">${itemCode}</cbc:ID>
      </cac:StandardItemIdentification>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="COP">${unitPrice}</cbc:PriceAmount>
      <cbc:BaseQuantity unitCode="EA">1.00</cbc:BaseQuantity>
    </cac:Price>
  </cac:InvoiceLine>`;
  }).join('\n');

  return `<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2"
  xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2"
  xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2"
  xmlns:ds="http://www.w3.org/2000/09/xmldsig#"
  xmlns:ext="urn:oasis:names:specification:ubl:schema:xsd:CommonExtensionComponents-2"
  xmlns:sts="dian:gov:co:facturaelectronica:Structures-2-1"
  xmlns:xades="http://uri.etsi.org/01903/v1.3.2#"
  xmlns:xades141="http://uri.etsi.org/01903/v1.4.1#"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xsi:schemaLocation="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2 http://docs.oasis-open.org/ubl/os-UBL-2.1/xsd/maindoc/UBL-Invoice-2.1.xsd">
  <ext:UBLExtensions>
    <ext:UBLExtension>
      <ext:ExtensionContent>
        <sts:DianExtensions>
          <sts:InvoiceControl>
            <sts:InvoiceAuthorization>${escapeXml(config.resolution_number)}</sts:InvoiceAuthorization>
            <sts:AuthorizationPeriod>
              <cbc:StartDate>${escapeXml(config.resolution_date)}</cbc:StartDate>
              <cbc:EndDate>${escapeXml(config.valid_until)}</cbc:EndDate>
            </sts:AuthorizationPeriod>
            <sts:AuthorizedInvoices>
              <sts:Prefix>${escapeXml(config.prefix)}</sts:Prefix>
              <sts:From>${config.range_from}</sts:From>
              <sts:To>${config.range_to}</sts:To>
            </sts:AuthorizedInvoices>
          </sts:InvoiceControl>
          <sts:InvoiceSource>
            <cbc:IdentificationCode listAgencyID="6" listAgencyName="United Nations Economic Commission for Europe" listSchemeURI="urn:oasis:names:specification:ubl:codelist:gc:CountryIdentificationCode-2.1">CO</cbc:IdentificationCode>
          </sts:InvoiceSource>
          <sts:SoftwareProvider>
            <sts:ProviderID schemeAgencyID="195" schemeAgencyName="CO, DIAN (Dirección de Impuestos y Aduanas Nacionales)" schemeID="${escapeXml(config.issuer_dv)}" schemeName="31">${escapeXml(config.issuer_nit)}</sts:ProviderID>
            <sts:SoftwareID schemeAgencyID="195" schemeAgencyName="CO, DIAN (Dirección de Impuestos y Aduanas Nacionales)">${escapeXml(config.software_id)}</sts:SoftwareID>
          </sts:SoftwareProvider>
          <sts:SoftwareSecurityCode schemeAgencyID="195" schemeAgencyName="CO, DIAN (Dirección de Impuestos y Aduanas Nacionales)">${escapeXml(securityCode)}</sts:SoftwareSecurityCode>
          <sts:AuthorizationProvider>
            <sts:AuthorizationProviderID schemeAgencyID="195" schemeAgencyName="CO, DIAN (Dirección de Impuestos y Aduanas Nacionales)" schemeID="4" schemeName="31">800197268</sts:AuthorizationProviderID>
          </sts:AuthorizationProvider>
          <sts:QRCode>${escapeXml(invoice.qr_data)}</sts:QRCode>
        </sts:DianExtensions>
      </ext:ExtensionContent>
    </ext:UBLExtension>
  </ext:UBLExtensions>
  <cbc:UBLVersionID>UBL 2.1</cbc:UBLVersionID>
  <cbc:CustomizationID>10</cbc:CustomizationID>
  <cbc:ProfileID>DIAN 2.1: Factura Electrónica de Venta</cbc:ProfileID>
  <cbc:ProfileExecutionID>${escapeXml(config.environment)}</cbc:ProfileExecutionID>
  <cbc:ID>${escapeXml(numFac)}</cbc:ID>
  <cbc:UUID schemeID="${escapeXml(config.environment)}" schemeName="CUFE-SHA384">${escapeXml(invoice.cufe)}</cbc:UUID>
  <cbc:IssueDate>${escapeXml(invoice.issue_date)}</cbc:IssueDate>
  <cbc:IssueTime>${escapeXml(invoice.issue_time)}</cbc:IssueTime>
  <cbc:InvoiceTypeCode>01</cbc:InvoiceTypeCode>
  <cbc:Note>Factura Electrónica generada por Software Propio Mucadele ERP POS</cbc:Note>
  <cbc:DocumentCurrencyCode>COP</cbc:DocumentCurrencyCode>
  <cbc:LineCountNumeric>${items ? items.length : 1}</cbc:LineCountNumeric>
  <cac:AccountingSupplierParty>
    <cbc:AdditionalAccountID>2</cbc:AdditionalAccountID>
    <cac:Party>
      <cac:PartyName>
        <cbc:Name>${escapeXml(config.issuer_name)}</cbc:Name>
      </cac:PartyName>
      <cac:PhysicalLocation>
        <cac:Address>
          <cbc:ID>47001</cbc:ID>
          <cbc:CityName>Santa Marta</cbc:CityName>
          <cbc:CountrySubentity>Magdalena</cbc:CountrySubentity>
          <cbc:CountrySubentityCode>47</cbc:CountrySubentityCode>
          <cac:AddressLine>
            <cbc:Line>${escapeXml(config.issuer_address)}</cbc:Line>
          </cac:AddressLine>
          <cac:Country>
            <cbc:IdentificationCode>CO</cbc:IdentificationCode>
            <cbc:Name languageID="es">Colombia</cbc:Name>
          </cac:Country>
        </cac:Address>
      </cac:PhysicalLocation>
      <cac:PartyTaxScheme>
        <cbc:RegistrationName>${escapeXml(config.issuer_name)}</cbc:RegistrationName>
        <cbc:CompanyID schemeAgencyID="195" schemeAgencyName="CO, DIAN (Dirección de Impuestos y Aduanas Nacionales)" schemeID="${escapeXml(config.issuer_dv)}" schemeName="31">${escapeXml(config.issuer_nit)}</cbc:CompanyID>
        <cbc:TaxLevelCode listName="48">O-48</cbc:TaxLevelCode>
        <cac:TaxScheme>
          <cbc:ID>01</cbc:ID>
          <cbc:Name>IVA</cbc:Name>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>${escapeXml(config.issuer_name)}</cbc:RegistrationName>
        <cbc:CompanyID schemeAgencyID="195" schemeAgencyName="CO, DIAN (Dirección de Impuestos y Aduanas Nacionales)" schemeID="${escapeXml(config.issuer_dv)}" schemeName="31">${escapeXml(config.issuer_nit)}</cbc:CompanyID>
      </cac:PartyLegalEntity>
      <cac:Contact>
        <cbc:Telephone>${escapeXml(config.issuer_phone)}</cbc:Telephone>
        <cbc:ElectronicMail>${escapeXml(config.issuer_email)}</cbc:ElectronicMail>
      </cac:Contact>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cbc:AdditionalAccountID>2</cbc:AdditionalAccountID>
    <cac:Party>
      <cac:PartyName>
        <cbc:Name>${escapeXml(customer.name)}</cbc:Name>
      </cac:PartyName>
      <cac:PhysicalLocation>
        <cac:Address>
          <cbc:ID>47001</cbc:ID>
          <cbc:CityName>Santa Marta</cbc:CityName>
          <cbc:CountrySubentity>Magdalena</cbc:CountrySubentity>
          <cbc:CountrySubentityCode>47</cbc:CountrySubentityCode>
          <cac:AddressLine>
            <cbc:Line>${escapeXml(customer.address || 'Santa Marta')}</cbc:Line>
          </cac:AddressLine>
          <cac:Country>
            <cbc:IdentificationCode>CO</cbc:IdentificationCode>
            <cbc:Name languageID="es">Colombia</cbc:Name>
          </cac:Country>
        </cac:Address>
      </cac:PhysicalLocation>
      <cac:PartyTaxScheme>
        <cbc:RegistrationName>${escapeXml(customer.name)}</cbc:RegistrationName>
        <cbc:CompanyID schemeAgencyID="195" schemeAgencyName="CO, DIAN (Dirección de Impuestos y Aduanas Nacionales)" schemeID="" schemeName="${escapeXml(customer.doc_type || '13')}">${escapeXml(customer.doc_number || customer.doc || '222222222222')}</cbc:CompanyID>
        <cbc:TaxLevelCode listName="49">R-99-PN</cbc:TaxLevelCode>
        <cac:TaxScheme>
          <cbc:ID>01</cbc:ID>
          <cbc:Name>IVA</cbc:Name>
        </cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity>
        <cbc:RegistrationName>${escapeXml(customer.name)}</cbc:RegistrationName>
        <cbc:CompanyID schemeAgencyID="195" schemeAgencyName="CO, DIAN (Dirección de Impuestos y Aduanas Nacionales)" schemeID="" schemeName="${escapeXml(customer.doc_type || '13')}">${escapeXml(customer.doc_number || customer.doc || '222222222222')}</cbc:CompanyID>
      </cac:PartyLegalEntity>
      <cac:Contact>
        <cbc:Telephone>${escapeXml(customer.phone || '+573000000000')}</cbc:Telephone>
        <cbc:ElectronicMail>${escapeXml(customer.email || 'consumidorfinal@dian.gov.co')}</cbc:ElectronicMail>
      </cac:Contact>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:PaymentMeans>
    <cbc:ID>1</cbc:ID>
    <cbc:PaymentMeansCode>${escapeXml(invoice.payment_method || '10')}</cbc:PaymentMeansCode>
    <cbc:PaymentDueDate>${escapeXml(invoice.issue_date)}</cbc:PaymentDueDate>
  </cac:PaymentMeans>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="COP">${valIva}</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="COP">${valFac}</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="COP">${valIva}</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:Percent>0.00</cbc:Percent>
        <cac:TaxScheme>
          <cbc:ID>01</cbc:ID>
          <cbc:Name>IVA</cbc:Name>
        </cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="COP">${valFac}</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="COP">${valFac}</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="COP">${valTot}</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="COP">${valTot}</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
${lineItemsXml}
</Invoice>`;
}

async function handleAdminDian(request, env) {
  const user = await verifySession(request, env);
  if (!user) {
    return jsonResponse({ ok: false, error: 'No autorizado' }, 401);
  }

  const url = new URL(request.url);
  const path = url.pathname;

  // 1. GET /api/admin/dian/config
  if (path === '/api/admin/dian/config' && request.method === 'GET') {
    if (!env || !env.DB) return jsonResponse({ ok: false, error: 'DB no disponible' }, 500);
    const config = await env.DB.prepare('SELECT * FROM dian_config WHERE id = 1').first();
    return jsonResponse({ ok: true, config: config || {} });
  }

  // 2. POST /api/admin/dian/config (Solo Admin)
  if (path === '/api/admin/dian/config' && request.method === 'POST') {
    if (!isAdminUser(user)) return jsonResponse({ ok: false, error: 'Requiere rol Administrador' }, 403);
    const body = await request.json().catch(() => ({}));
    if (!env || !env.DB) return jsonResponse({ ok: false, error: 'DB no disponible' }, 500);

    await env.DB.prepare(
      `UPDATE dian_config SET
        environment = COALESCE(?, environment),
        software_id = COALESCE(?, software_id),
        software_pin = COALESCE(?, software_pin),
        test_set_id = COALESCE(?, test_set_id),
        technical_key = COALESCE(?, technical_key),
        resolution_number = COALESCE(?, resolution_number),
        resolution_date = COALESCE(?, resolution_date),
        prefix = COALESCE(?, prefix),
        range_from = COALESCE(?, range_from),
        range_to = COALESCE(?, range_to),
        current_consecutive = COALESCE(?, current_consecutive),
        valid_until = COALESCE(?, valid_until),
        issuer_nit = COALESCE(?, issuer_nit),
        issuer_dv = COALESCE(?, issuer_dv),
        issuer_name = COALESCE(?, issuer_name),
        issuer_trade_name = COALESCE(?, issuer_trade_name),
        issuer_address = COALESCE(?, issuer_address),
        issuer_phone = COALESCE(?, issuer_phone),
        issuer_email = COALESCE(?, issuer_email),
        updated_at = CURRENT_TIMESTAMP
      WHERE id = 1`
    ).bind(
      body.environment, body.software_id, body.software_pin, body.test_set_id,
      body.technical_key, body.resolution_number, body.resolution_date,
      body.prefix, body.range_from, body.range_to, body.current_consecutive,
      body.valid_until, body.issuer_nit, body.issuer_dv, body.issuer_name,
      body.issuer_trade_name, body.issuer_address, body.issuer_phone, body.issuer_email
    ).run();

    const updated = await env.DB.prepare('SELECT * FROM dian_config WHERE id = 1').first();
    return jsonResponse({ ok: true, config: updated });
  }

  // 3. GET /api/admin/dian/invoices
  if (path === '/api/admin/dian/invoices' && request.method === 'GET') {
    if (!env || !env.DB) return jsonResponse({ ok: false, error: 'DB no disponible' }, 500);
    const limit = Math.min(Number(url.searchParams.get('limit')) || 50, 100);
    const rows = await env.DB.prepare(
      'SELECT id, order_number, invoice_number, prefix, consecutive, cufe, issue_date, issue_time, customer_name, customer_doc, total, status, created_at FROM dian_invoices ORDER BY id DESC LIMIT ?'
    ).bind(limit).all();
    return jsonResponse({ ok: true, invoices: rows.results || [] });
  }

  // 4. GET /api/admin/dian/invoices/:id/xml
  if (path.startsWith('/api/admin/dian/invoices/') && path.endsWith('/xml') && request.method === 'GET') {
    if (!env || !env.DB) return jsonResponse({ ok: false, error: 'DB no disponible' }, 500);
    const parts = path.split('/');
    const invId = parts[parts.length - 2];
    const invoice = await env.DB.prepare('SELECT invoice_number, xml_signed FROM dian_invoices WHERE id = ? OR invoice_number = ?').bind(invId, invId).first();
    if (!invoice || !invoice.xml_signed) {
      return new Response('Factura XML no encontrada', { status: 404 });
    }
    return new Response(invoice.xml_signed, {
      status: 200,
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
        'Content-Disposition': `attachment; filename="${invoice.invoice_number}.xml"`,
        ...CORS_HEADERS,
      },
    });
  }

  // 5. POST /api/admin/dian/generate-invoice
  if (path === '/api/admin/dian/generate-invoice' && request.method === 'POST') {
    if (!env || !env.DB) return jsonResponse({ ok: false, error: 'DB no disponible' }, 500);
    const body = await request.json().catch(() => ({}));
    const config = await env.DB.prepare('SELECT * FROM dian_config WHERE id = 1').first();
    if (!config) return jsonResponse({ ok: false, error: 'Configuración DIAN no encontrada' }, 500);

    const consecutive = Number(config.current_consecutive) || 1;
    const prefix = config.prefix || 'SETP';
    const invoiceNumber = `${prefix}${consecutive}`;

    // Fecha y hora oficial Colombia (UTC-5)
    const nowBogota = new Date(Date.now() - 5 * 3600 * 1000);
    const issueDate = nowBogota.toISOString().slice(0, 10);
    const issueTime = nowBogota.toISOString().slice(11, 19) + '-05:00';

    const subtotal = Number(body.subtotal || body.total || 0);
    const taxIva = Number(body.tax_iva || 0);
    const taxInc = Number(body.tax_inc || 0);
    const total = Number(body.total || subtotal);

    const customer = {
      name: body.customer_name || 'Consumidor Final',
      doc_type: body.customer_doc_type || '13',
      doc_number: body.customer_doc || '222222222222',
      email: body.customer_email || 'facturacion@mucadele.com.co',
      phone: body.customer_phone || '+573184131391',
      address: body.customer_address || 'Santa Marta, Magdalena',
    };

    // Calcular CUFE Anexo Técnico 1.9
    const cufe = await calculateCUFE({
      numFac: invoiceNumber,
      fecFac: issueDate,
      horFac: issueTime,
      valFac: subtotal,
      codImp1: '01',
      valImp1: taxIva,
      codImp2: '04',
      valImp2: taxInc,
      codImp3: '03',
      valImp3: 0,
      valTot: total,
      nitOfe: config.issuer_nit,
      numAdq: customer.doc_number,
      clTec: config.technical_key,
      tipoAmb: config.environment || '2',
    });

    const securityCode = await calculateSoftwareSecurityCode(config.software_id, config.software_pin, invoiceNumber);
    const qrData = buildDIANQRCode({
      numFac: invoiceNumber,
      fecFac: issueDate,
      horFac: issueTime,
      nitOfe: config.issuer_nit,
      numAdq: customer.doc_number,
      valFac: subtotal,
      valIva: taxIva,
      valOtroImp: taxInc,
      valTot: total,
      cufe,
    });

    const items = body.items || [
      { id: 'PROD-01', name: 'Consumo Licorería / Venta Mostrador', quantity: 1, price: total },
    ];

    const xml = buildUBL21InvoiceXML({
      config,
      invoice: { prefix, consecutive, cufe, qr_data: qrData, issue_date: issueDate, issue_time: issueTime, subtotal, tax_iva: taxIva, total, payment_method: body.payment_method || '10' },
      items,
      customer,
      securityCode,
    });

    // Guardar en dian_invoices e incrementar consecutivo atómicamente
    await env.DB.prepare(
      `INSERT INTO dian_invoices (
        order_number, invoice_number, prefix, consecutive, cufe, qr_data,
        issue_date, issue_time, customer_id, customer_name, customer_doc_type,
        customer_doc, customer_email, customer_phone, payment_method,
        subtotal, tax_iva, tax_inc, total, status, xml_signed
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).bind(
      body.order_number || null, invoiceNumber, prefix, consecutive, cufe, qrData,
      issueDate, issueTime, body.customer_id || null, customer.name, customer.doc_type,
      customer.doc_number, customer.email, customer.phone, body.payment_method || '10',
      subtotal, taxIva, taxInc, total, 'generated', xml
    ).run();

    await env.DB.prepare(
      'UPDATE dian_config SET current_consecutive = current_consecutive + 1 WHERE id = 1'
    ).run();

    return jsonResponse({
      ok: true,
      invoice_number: invoiceNumber,
      cufe,
      qr_data: qrData,
      issue_date: issueDate,
      issue_time: issueTime,
      total,
      xml_url: `/api/admin/dian/invoices/${invoiceNumber}/xml`,
    });
  }

  // 6. POST /api/admin/dian/run-test-set (Habilitación Software Propio DIAN)
  if (path === '/api/admin/dian/run-test-set' && request.method === 'POST') {
    if (!isAdminUser(user)) return jsonResponse({ ok: false, error: 'Requiere rol Administrador' }, 403);
    if (!env || !env.DB) return jsonResponse({ ok: false, error: 'DB no disponible' }, 500);

    const config = await env.DB.prepare('SELECT * FROM dian_config WHERE id = 1').first();
    if (!config) return jsonResponse({ ok: false, error: 'Configuración DIAN no encontrada' }, 500);

    const testSetId = config.test_set_id || 'TEST-SET-MUCADELE-2026';
    const testCases = [
      { name: 'Factura 1: Venta Contado Efectivo Licor Nacional', subtotal: 54000, iva: 0, total: 54000, pay: '10', items: [{ id: 'antioqueno-azul-750', name: 'Aguardiente Antioqueño Azul 750ml', quantity: 1, price: 54000 }] },
      { name: 'Factura 2: Venta Whisky Importado Tarjeta Débito', subtotal: 160000, iva: 0, total: 160000, pay: '49', items: [{ id: 'jw-black-750', name: 'Johnnie Walker Black Label 700ml', quantity: 1, price: 160000 }] },
      { name: 'Factura 3: Venta Múltiple Cerveza + Ron Contado', subtotal: 96000, iva: 0, total: 96000, pay: '10', items: [{ id: 'six-club-dorada', name: 'Six Pack Club Colombia', quantity: 1, price: 28000 }, { id: 'ron-medellin-8-750', name: 'Ron Medellín 8 Años 750ml', quantity: 1, price: 68000 }] },
      { name: 'Factura 4: Consumidor Corporativo NIT con IVA discriminado', subtotal: 300000, iva: 57000, total: 357000, pay: '10', docType: '31', doc: '900543210', custName: 'DISTRIBUIDORA DEL CARIBE S.A.S.', items: [{ id: 'promo-evento-1', name: 'Paquete Eventos Empresariales', quantity: 1, price: 300000 }] },
      { name: 'Factura 5: Venta Mostrador Tarjeta Crédito', subtotal: 85000, iva: 0, total: 85000, pay: '48', items: [{ id: 'tequila-1800', name: 'Tequila 1800 Reposado', quantity: 1, price: 85000 }] },
      { name: 'Factura 6: Venta Domicilio Shipday Santa Marta', subtotal: 62000, iva: 0, total: 62000, pay: '10', items: [{ id: 'antioqueno-verde-750', name: 'Aguardiente Antioqueño Verde 750ml', quantity: 1, price: 52000 }, { id: 'domicilio', name: 'Servicio de Entrega Domiciliaria', quantity: 1, price: 10000 }] },
      { name: 'Factura 7: Venta Mayorista Menor con Descuento', subtotal: 210000, iva: 0, total: 210000, pay: '10', items: [{ id: 'ron-caldas-trad-750', name: 'Ron Caldas Tradicional x 4', quantity: 4, price: 52500 }] },
      { name: 'Factura 8: Factura Final de Cierre Set de Habilitación', subtotal: 120000, iva: 0, total: 120000, pay: '49', items: [{ id: 'combo-cierre', name: 'Combo Parranda Vallenata', quantity: 1, price: 120000 }] },
    ];

    const results = [];
    let currentConsecutive = Number(config.current_consecutive) || 1;
    const prefix = config.prefix || 'SETP';
    const nowBogota = new Date(Date.now() - 5 * 3600 * 1000);
    const issueDate = nowBogota.toISOString().slice(0, 10);

    for (let i = 0; i < testCases.length; i++) {
      const tc = testCases[i];
      const invNum = `${prefix}${currentConsecutive}`;
      const timeOffsetSeconds = i * 15;
      const issueTime = new Date(nowBogota.getTime() + timeOffsetSeconds * 1000).toISOString().slice(11, 19) + '-05:00';

      const customer = {
        name: tc.custName || 'Consumidor Final Pruebas',
        doc_type: tc.docType || '13',
        doc_number: tc.doc || '222222222222',
        email: 'facturacion@mucadele.com.co',
        phone: '+573184131391',
        address: 'Santa Marta, Magdalena',
      };

      const cufe = await calculateCUFE({
        numFac: invNum,
        fecFac: issueDate,
        horFac: issueTime,
        valFac: tc.subtotal,
        codImp1: '01',
        valImp1: tc.iva,
        codImp2: '04',
        valImp2: 0,
        codImp3: '03',
        valImp3: 0,
        valTot: tc.total,
        nitOfe: config.issuer_nit,
        numAdq: customer.doc_number,
        clTec: config.technical_key,
        tipoAmb: config.environment || '2',
      });

      const secCode = await calculateSoftwareSecurityCode(config.software_id, config.software_pin, invNum);
      const qr = buildDIANQRCode({
        numFac: invNum,
        fecFac: issueDate,
        horFac: issueTime,
        nitOfe: config.issuer_nit,
        numAdq: customer.doc_number,
        valFac: tc.subtotal,
        valIva: tc.iva,
        valOtroImp: 0,
        valTot: tc.total,
        cufe,
      });

      const xml = buildUBL21InvoiceXML({
        config,
        invoice: { prefix, consecutive: currentConsecutive, cufe, qr_data: qr, issue_date: issueDate, issue_time: issueTime, subtotal: tc.subtotal, tax_iva: tc.iva, total: tc.total, payment_method: tc.pay },
        items: tc.items,
        customer,
        securityCode: secCode,
      });

      await env.DB.prepare(
        `INSERT OR REPLACE INTO dian_invoices (
          order_number, invoice_number, prefix, consecutive, cufe, qr_data,
          issue_date, issue_time, customer_id, customer_name, customer_doc_type,
          customer_doc, customer_email, customer_phone, payment_method,
          subtotal, tax_iva, tax_inc, total, status, xml_signed
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      ).bind(
        `TEST-SET-${i + 1}`, invNum, prefix, currentConsecutive, cufe, qr,
        issueDate, issueTime, null, customer.name, customer.doc_type,
        customer.doc_number, customer.email, customer.phone, tc.pay,
        tc.subtotal, tc.iva, 0, tc.total, 'test_generated', xml
      ).run();

      results.push({
        test_case: i + 1,
        name: tc.name,
        invoice_number: invNum,
        cufe,
        total: tc.total,
        xml_url: `/api/admin/dian/invoices/${invNum}/xml`,
      });

      currentConsecutive++;
    }

    await env.DB.prepare(
      'UPDATE dian_config SET current_consecutive = ? WHERE id = 1'
    ).bind(currentConsecutive).run();

    return jsonResponse({
      ok: true,
      test_set_id: testSetId,
      total_invoices_generated: results.length,
      next_consecutive: currentConsecutive,
      results,
    });
  }

  return jsonResponse({ ok: false, error: 'Endpoint DIAN no encontrado' }, 404);
}

const PROTECTED_PREFIXES = ['/admin', '/pos', '/manual', '/clientes'];

function isProtectedPath(rawPath) {
  if (!rawPath || typeof rawPath !== 'string') return false;
  const normalized = rawPath.toLowerCase().replace(/\/+$/, '') || '/';
  for (const prefix of PROTECTED_PREFIXES) {
    if (
      normalized === prefix ||
      normalized === `${prefix}.html` ||
      normalized === `${prefix}.js` ||
      normalized.startsWith(`${prefix}/`)
    ) {
      return true;
    }
  }
  return false;
}

// --- Gestión de Usuarios Operativos y Cajeros (/api/admin/users) ---
async function handleAdminUsers(request, env) {
  const user = await verifySession(request, env);
  if (!user || !isAdminUser(user)) {
    return jsonResponse({ ok: false, error: 'Requiere permisos de Superadmin.' }, 403);
  }
  if (!env || !env.DB) return jsonResponse({ ok: false, error: 'Base de datos no disponible.' }, 500);
  await ensurePhase1Schema(env);

  if (request.method === 'GET') {
    const res = await env.DB.prepare(
      'SELECT id, username, role, active, created_at, created_by, last_login_at FROM users ORDER BY created_at DESC'
    ).all();
    return jsonResponse({ ok: true, users: res.results || [] });
  }

  if (request.method === 'POST') {
    const body = await request.json().catch(() => ({}));
    const username = String(body.username || '').trim();
    const password = String(body.password || '').trim();
    const role = body.role === 'admin' ? 'admin' : 'vendedor';

    if (username.length < 3 || password.length < 8) {
      return jsonResponse({ ok: false, error: 'Usuario y clave de mínimo 8 caracteres.' }, 400);
    }

    const exists = await env.DB.prepare('SELECT id FROM users WHERE LOWER(username) = LOWER(?) LIMIT 1').bind(username).first();
    if (exists) {
      return jsonResponse({ ok: false, error: 'Ese nombre de usuario ya está registrado.' }, 400);
    }

    const id = crypto.randomUUID();
    const passwordHash = await hashPasswordPBKDF2(password);
    const createdAt = getBogotaNowTimestamp();
    await env.DB.prepare(
      `INSERT INTO users (id, username, password_hash, role, active, created_at, created_by)
       VALUES (?, ?, ?, ?, 1, ?, ?)`
    ).bind(id, username, passwordHash, role, createdAt, user.username || 'superadmin').run();

    return jsonResponse({
      ok: true,
      user: { id, username, role, active: 1, created_at: createdAt, created_by: user.username },
      message: 'Usuario creado exitosamente.',
    });
  }

  if (request.method === 'PATCH') {
    const body = await request.json().catch(() => ({}));
    const id = String(body.id || '').trim();
    if (!id) return jsonResponse({ ok: false, error: 'Falta id.' }, 400);

    const target = await env.DB.prepare('SELECT * FROM users WHERE id = ? LIMIT 1').bind(id).first();
    if (!target) return jsonResponse({ ok: false, error: 'Usuario no encontrado.' }, 404);

    if (body.password !== undefined && String(body.password).trim() !== '') {
      const newPass = String(body.password).trim();
      if (newPass.length < 8) {
        return jsonResponse({ ok: false, error: 'La nueva contraseña debe tener mínimo 8 caracteres.' }, 400);
      }
      const newHash = await hashPasswordPBKDF2(newPass);
      await env.DB.prepare('UPDATE users SET password_hash = ? WHERE id = ?').bind(newHash, id).run();
    }

    if (body.active !== undefined) {
      const activeVal = Number(body.active) ? 1 : 0;
      await env.DB.prepare('UPDATE users SET active = ? WHERE id = ?').bind(activeVal, id).run();
    }

    if (body.role === 'admin' || body.role === 'vendedor') {
      await env.DB.prepare('UPDATE users SET role = ? WHERE id = ?').bind(body.role, id).run();
    }

    return jsonResponse({ ok: true, message: 'Usuario actualizado correctamente.' });
  }

  return jsonResponse({ ok: false, error: 'Method Not Allowed' }, 405);
}

// --- Configuración del Establecimiento y Modo DIAN 2027 (/api/settings y /api/admin/settings) ---
async function handleStoreSettings(request, env, requireAdmin = false) {
  if (request.method === 'GET') {
    const settings = await getStoreSettings(env);
    return jsonResponse({ ok: true, settings });
  }

  if (request.method === 'POST' && requireAdmin) {
    const user = await verifySession(request, env);
    if (!user || !isAdminUser(user)) {
      return jsonResponse({ ok: false, error: 'Requiere rol Administrador.' }, 403);
    }
    if (!env || !env.DB) return jsonResponse({ ok: false, error: 'Base de datos no disponible.' }, 500);
    await ensurePhase1Schema(env);

    const body = await request.json().catch(() => ({}));
    const current = await getStoreSettings(env);
    const storeName = body.store_name !== undefined ? String(body.store_name).trim() || current.store_name : current.store_name;
    const storeAddress = body.store_address !== undefined ? String(body.store_address).trim() || current.store_address : current.store_address;
    const storePhone = body.store_phone !== undefined ? String(body.store_phone).trim() || current.store_phone : current.store_phone;
    const nequiNumber = body.nequi_number !== undefined ? String(body.nequi_number).trim() : current.nequi_number;
    const daviplataNumber = body.daviplata_number !== undefined ? String(body.daviplata_number).trim() : current.daviplata_number;
    const bankAccountInfo = body.bank_account_info !== undefined ? String(body.bank_account_info).trim() : current.bank_account_info;
    const dianEnabled = body.dian_enabled !== undefined ? (Number(body.dian_enabled) ? 1 : 0) : current.dian_enabled;
    const shipdayEnabled = body.shipday_enabled !== undefined ? (Number(body.shipday_enabled) ? 1 : 0) : current.shipday_enabled;
    const requireOpenShift = body.require_open_shift !== undefined ? (Number(body.require_open_shift) ? 1 : 0) : current.require_open_shift;
    const updatedAt = getBogotaNowTimestamp();

    await env.DB.prepare(
      `UPDATE store_settings
       SET store_name = ?, store_address = ?, store_phone = ?, nequi_number = ?, daviplata_number = ?,
           bank_account_info = ?, dian_enabled = ?, shipday_enabled = ?, require_open_shift = ?, updated_at = ?
       WHERE id = 1`
    ).bind(
      storeName,
      storeAddress,
      storePhone,
      nequiNumber,
      daviplataNumber,
      bankAccountInfo,
      dianEnabled,
      shipdayEnabled,
      requireOpenShift,
      updatedAt
    ).run();

    const updated = await getStoreSettings(env);
    return jsonResponse({ ok: true, settings: updated, message: 'Configuración guardada correctamente.' });
  }

  return jsonResponse({ ok: false, error: 'Method Not Allowed' }, 405);
}

// --- Sincronizador de Corte Final desde Alegra POS (/api/admin/alegra/sync) ---
function classifyAlegraCategory(name, type) {
  const n = (name || '').toUpperCase();
  if (type === 'kit' || n.includes('COMBO') || n.includes('PACK X') || n.includes('PROMO')) return 'combos';
  if (/WHISKY|PARR|BUCHANAN|JOHNNIE|BLACK|CHIVAS|JACK DANIEL|BALLANTINE|GRANT|SINGLETON/.test(n)) return 'whisky';
  if (/AGUARDIENTE|ANTIOQUE|GUARO|RON |MEDELLIN|CALDAS|ZACAPA|HAVANA|BACARDI|SANTAFE/.test(n)) return 'aguardiente-ron';
  if (/CERVEZA|CORONA|CORONITA|HEINEKEN|AGUILA|COSTEÑA|COSTEÑITA|POKER|CLUB COLOMBIA|BUDWEISER|MILLER|STELLA|ANDINA|SMIRNOFF ICE|MIKE|NATIVA/.test(n)) return 'cervezas';
  return 'otros';
}

function extractAlegraPresentation(name) {
  const n = (name || '').toUpperCase();
  if (n.includes('750')) return '750 ml';
  if (n.includes('375') || n.includes('MEDIA')) return '375 ml · Media';
  if (n.includes('LITRO') || n.includes('1000') || n.includes('1L')) return '1000 ml · Litro';
  if (n.includes('330')) return '330 ml';
  if (n.includes('269')) return '269 ml';
  if (n.includes('250')) return '250 ml';
  if (n.includes('SIX') || n.includes('PACK X 6')) return 'Six Pack';
  if (n.includes('LATA')) return 'Lata';
  if (n.includes('BOTELLA')) return 'Botella';
  return 'Unidad';
}

function buildAlegraSlug(name, alegraId) {
  const base = String(name || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return `${base || 'prod'}-${alegraId}`;
}

async function fetchAlegraPaginated(endpoint, authHeader) {
  const all = [];
  let start = 0;
  const limit = 30;
  for (let page = 0; page < 40; page++) {
    const resp = await fetch(`https://api.alegra.com/api/v1/${endpoint}?start=${start}&limit=${limit}`, {
      headers: { Authorization: authHeader, Accept: 'application/json' },
    });
    if (!resp.ok) {
      const errTxt = await resp.text().catch(() => '');
      throw new Error(`Alegra API (${resp.status}): ${errTxt.slice(0, 140) || 'Credenciales o token inválidos'}`);
    }
    const batch = await resp.json();
    if (!Array.isArray(batch) || batch.length === 0) break;
    all.push(...batch);
    if (batch.length < limit) break;
    start += limit;
  }
  return all;
}

async function handleAdminAlegraSync(request, env) {
  const user = await verifySession(request, env);
  if (!user || !isAdminUser(user)) {
    return jsonResponse({ ok: false, error: 'Requiere permisos de Administrador.' }, 403);
  }
  if (request.method !== 'POST') {
    return jsonResponse({ ok: false, error: 'Method Not Allowed' }, 405);
  }
  if (!env || !env.DB) {
    return jsonResponse({ ok: false, error: 'Base de datos D1 no disponible.' }, 500);
  }

  await ensurePhase1Schema(env);
  const body = await request.json().catch(() => ({}));
  const email = String(body.alegra_email || '').trim();
  const token = String(body.alegra_token || '').trim();
  const syncProducts = body.sync_products !== false;
  const syncCustomers = body.sync_customers !== false;
  const syncSuppliers = body.sync_suppliers !== false;

  if (!email || !token) {
    return jsonResponse({ ok: false, error: 'Ingrese el correo y el Token API de Alegra.' }, 400);
  }

  const authHeader = 'Basic ' + btoa(`${email}:${token}`);
  const summary = {
    products_synced: 0,
    products_in_stock: 0,
    customers_synced: 0,
    customers_with_debt: 0,
    suppliers_synced: 0,
    synced_at: getBogotaNowTimestamp(),
  };

  try {
    if (syncCustomers || syncSuppliers) {
      const contacts = await fetchAlegraPaginated('contacts', authHeader);

      if (syncSuppliers) {
        const existingSuppRes = await env.DB.prepare('SELECT name FROM suppliers').all();
        const existingNames = new Set((existingSuppRes.results || []).map((s) => String(s.name || '').trim().toLowerCase()));
        const rawSuppliers = contacts.filter((c) => Array.isArray(c.type) && c.type.includes('provider') && c.name && c.name.trim().length > 1);

        const stmts = [];
        for (const s of rawSuppliers) {
          const cleanName = s.name.trim();
          const key = cleanName.toLowerCase();
          if (existingNames.has(key)) continue;
          existingNames.add(key);
          const contactName =
            (s.nameObject?.firstName ? `${s.nameObject.firstName} ${s.nameObject.lastName || ''}`.trim() : '') ||
            'Asesor Comercial';
          const phone = s.phonePrimary || s.mobile || '+573015153867';
          stmts.push(
            env.DB.prepare(
              'INSERT INTO suppliers (name, contact_name, phone, email, delivery_days) VALUES (?, ?, ?, ?, ?)'
            ).bind(cleanName, contactName, phone, s.email || '', 'Lunes a Sábado')
          );
          summary.suppliers_synced++;
        }
        for (let i = 0; i < stmts.length; i += 40) {
          await env.DB.batch(stmts.slice(i, i + 40));
        }
      }

      if (syncCustomers) {
        const rawClients = contacts.filter(
          (c) => Array.isArray(c.type) && c.type.includes('client') && c.name && c.identification && String(c.identification).trim().length >= 3
        );
        const stmts = [];
        const seenDocs = new Set();
        for (const cl of rawClients) {
          const doc = String(cl.identification).trim().replace(/\D/g, '') || String(cl.identification).trim();
          if (!doc || seenDocs.has(doc)) continue;
          seenDocs.add(doc);
          const debt = Math.max(0, Number(cl.balance || 0));
          if (debt > 0) summary.customers_with_debt++;
          stmts.push(
            env.DB.prepare(
              `INSERT INTO customers (doc_type, doc_number, dv, name, commercial_name, email, phone, address, city_code, tax_regime, fiscal_responsibility, current_debt)
               VALUES (?, ?, ?, ?, ?, ?, ?, ?, '47001', '49', 'R-99-PN', ?)
               ON CONFLICT(doc_number) DO UPDATE SET
                 name = excluded.name,
                 phone = CASE WHEN excluded.phone != '3000000000' THEN excluded.phone ELSE customers.phone END,
                 email = CASE WHEN excluded.email != '' THEN excluded.email ELSE customers.email END,
                 address = CASE WHEN excluded.address != '' THEN excluded.address ELSE customers.address END,
                 current_debt = excluded.current_debt`
            ).bind(
              cl.identificationObject?.type || 'CC',
              doc,
              cl.identificationObject?.dv || '',
              cl.name.trim(),
              cl.commercialName || '',
              cl.email || '',
              cl.phonePrimary || cl.mobile || '3000000000',
              cl.address?.address || '',
              debt
            )
          );
          summary.customers_synced++;
        }
        for (let i = 0; i < stmts.length; i += 40) {
          await env.DB.batch(stmts.slice(i, i + 40));
        }
      }
    }

    if (syncProducts) {
      const items = await fetchAlegraPaginated('items', authHeader);
      const activeItems = items.filter(
        (i) => i.status === 'active' && i.name && i.name.trim().length > 1 && !/^test$|^a$|^aa$/i.test(i.name.trim())
      );

      // Preservar fotografías ya curadas en D1 cuando Alegra no provea imagen propia
      const curProdsRes = await env.DB.prepare('SELECT id, imageUrl, supplier_id, barcode FROM products').all();
      const existingProds = new Map((curProdsRes.results || []).map((p) => [p.id, p]));
      const alegraIdToSlug = new Map(items.map((it) => [String(it.id), buildAlegraSlug(it.name, it.id)]));
      const alegraById = new Map(items.map((it) => [String(it.id), it]));
      const fallbackImg = 'https://olimpica.vteximg.com.br/arquivos/ids/2492092/5000281003160_cd5cdf6c25ec4403ad9ca386feedb1cd.webp';
      const nowStr = getBogotaNowTimestamp();

      const stmts = [];
      for (const item of activeItems) {
        const slug = buildAlegraSlug(item.name, item.id);
        const prev = existingProds.get(slug);
        const category = classifyAlegraCategory(item.name, item.type);
        const presentation = extractAlegraPresentation(item.name);
        const mainPriceObj = item.price?.find((p) => p.main) || item.price?.[0] || {};
        const price = Math.max(500, Number(mainPriceObj.price || 5000));
        const stock = Math.max(0, Math.round(Number(item.inventory?.availableQuantity || 0)));
        const minStock = Math.max(0, Math.round(Number(item.inventory?.minQuantity || 6)));
        let costPrice = Math.max(0, Math.round(Number(item.inventory?.unitCost || 0)));
        const barcode = String(item.reference || prev?.barcode || '').trim();
        const kitItems = [];

        if (item.type === 'kit' && Array.isArray(item.subitems) && item.subitems.length > 0) {
          let kitCostSum = 0;
          for (const sub of item.subitems) {
            const subItem = sub.item || alegraById.get(String(sub.id || '')) || {};
            const subId = String(subItem.id || '');
            const subSlug = alegraIdToSlug.get(subId) || buildAlegraSlug(subItem.name, subId);
            const qty = Math.max(1, Math.round(Number(sub.quantity || 1)));
            const subCost = Number(subItem.inventory?.unitCost || alegraById.get(subId)?.inventory?.unitCost || 0);
            kitCostSum += qty * subCost;
            if (subId && subItem.name) {
              kitItems.push({ product_id: subSlug, name: String(subItem.name).trim(), qty });
            }
          }
          if (costPrice === 0 && kitCostSum > 0) costPrice = Math.round(kitCostSum);
        }

        const kitJson = kitItems.length > 0 ? JSON.stringify(kitItems) : '';
        const imageUrl = prev?.imageUrl || item.images?.[0]?.url || fallbackImg;
        const sortOrder = stock > 0 || kitItems.length > 0 ? 10 : 80;
        if (stock > 0) summary.products_in_stock++;

        stmts.push(
          env.DB.prepare(
            `INSERT INTO products (id, name, presentation, category, imageUrl, price, cost_price, barcode, kit_items_json, stock, min_stock, reorder_qty, supplier_id, active, sort_order, updated_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 12, ?, 1, ?, ?)
             ON CONFLICT(id) DO UPDATE SET
               name = excluded.name,
               price = excluded.price,
               cost_price = CASE WHEN excluded.cost_price > 0 THEN excluded.cost_price ELSE products.cost_price END,
               barcode = CASE WHEN excluded.barcode != '' THEN excluded.barcode ELSE products.barcode END,
               kit_items_json = excluded.kit_items_json,
               stock = excluded.stock,
               min_stock = excluded.min_stock,
               active = 1,
               sort_order = excluded.sort_order,
               updated_at = excluded.updated_at`
          ).bind(slug, item.name.trim(), presentation, category, imageUrl, price, costPrice, barcode, kitJson, stock, minStock, prev?.supplier_id || null, sortOrder, nowStr)
        );
        summary.products_synced++;
      }
      for (let i = 0; i < stmts.length; i += 40) {
        await env.DB.batch(stmts.slice(i, i + 40));
      }
    }

    return jsonResponse({
      ok: true,
      summary,
      message: `Corte sincronizado con éxito: ${summary.products_synced} productos (${summary.products_in_stock} con stock), ${summary.customers_synced} clientes y ${summary.suppliers_synced} proveedores nuevos.`,
    });
  } catch (err) {
    return jsonResponse({ ok: false, error: err.message || 'Error sincronizando con Alegra.' }, 500);
  }
}

// --- Visor de Kardex Auditable (/api/admin/kardex) ---
async function handleAdminKardex(request, env) {
  const user = await verifySession(request, env);
  if (!user || !isAdminUser(user)) {
    return jsonResponse({ ok: false, error: 'Requiere rol Administrador.' }, 403);
  }
  if (!env || !env.DB) return jsonResponse({ ok: false, error: 'Base de datos no disponible.' }, 500);
  await ensurePhase1Schema(env);

  const url = new URL(request.url);
  const productId = (url.searchParams.get('product_id') || '').trim();
  const q = (url.searchParams.get('q') || '').trim();
  const limit = Math.min(200, Math.max(10, Number(url.searchParams.get('limit')) || 80));

  let res;
  if (productId) {
    res = await env.DB.prepare('SELECT * FROM inventory_movements WHERE product_id = ? ORDER BY id DESC LIMIT ?')
      .bind(productId, limit)
      .all();
  } else if (q) {
    const pat = `%${q}%`;
    res = await env.DB.prepare(
      'SELECT * FROM inventory_movements WHERE product_name LIKE ? OR reference LIKE ? OR movement_type LIKE ? ORDER BY id DESC LIMIT ?'
    )
      .bind(pat, pat, pat, limit)
      .all();
  } else {
    res = await env.DB.prepare('SELECT * FROM inventory_movements ORDER BY id DESC LIMIT ?').bind(limit).all();
  }

  return jsonResponse({ ok: true, movements: res.results || [] });
}

// --- Monitor Ligero de Domicilios Web y Efectivo en Bolsillo de Motorizados (/api/pos/dispatch-monitor) ---
async function handlePosDispatchMonitor(request, env) {
  const user = await verifySession(request, env);
  if (!user) return jsonResponse({ ok: false, error: 'No autorizado.' }, 401);
  if (!env || !env.DB) return jsonResponse({ ok: false, error: 'Base de datos no disponible.' }, 500);
  await ensurePhase1Schema(env);

  const ordersRes = await env.DB.prepare(
    `SELECT order_number, shipday_order_id, order_type, customer_name, customer_phone, customer_doc, customer_address,
            payment_method, total, delivery_fee, carrier_id, carrier_name, tracking_link, items_json,
            created_at, payment_status, payment_details, order_state, driver_cash_status, driver_settled_at
     FROM orders
     WHERE order_type IN ('delivery', 'pickup')
       AND order_state != 'CANCELLED'
       AND (order_state NOT IN ('ORDER_DELIVERED', 'COMPLETED_AT_COUNTER') OR driver_cash_status = 'pending_driver')
     ORDER BY created_at DESC LIMIT 40`
  ).all();

  // Contar historial de pedidos entregados por teléfono para semáforo Nuevo vs Recurrente
  const rawOrders = ordersRes.results || [];
  const phoneHistoryMap = new Map();
  try {
    const histRes = await env.DB.prepare(
      `SELECT customer_phone, COUNT(*) as cnt
       FROM orders
       WHERE order_state IN ('ORDER_DELIVERED', 'COMPLETED_AT_COUNTER')
       GROUP BY customer_phone`
    ).all();
    for (const r of histRes.results || []) {
      const clean = String(r.customer_phone || '').replace(/\D/g, '').slice(-10);
      if (clean) phoneHistoryMap.set(clean, (phoneHistoryMap.get(clean) || 0) + Number(r.cnt || 0));
    }
  } catch {}

  const list = rawOrders.map((o) => {
    let items = [];
    try { items = JSON.parse(o.items_json || '[]'); } catch {}
    let paymentDetailsObj = {};
    try { paymentDetailsObj = JSON.parse(o.payment_details || '{}') || {}; } catch {}
    let cashToCollect = 0;
    if (o.driver_cash_status === 'pending_driver') {
      if (o.payment_method === 'efectivo') {
        cashToCollect = Number(o.total || 0);
      } else if (o.payment_method === 'combinado') {
        const cashPart = (paymentDetailsObj.split || []).find((s) => s.method === 'efectivo');
        cashToCollect = Number(cashPart?.amount || 0);
      }
    }
    const cleanPhone = String(o.customer_phone || '').replace(/\D/g, '').slice(-10);
    const previousOrdersCount = cleanPhone ? (phoneHistoryMap.get(cleanPhone) || 0) : 0;
    return {
      ...o,
      items,
      payment_details_obj: paymentDetailsObj,
      delivery_instruction: paymentDetailsObj.deliveryInstruction || '',
      previous_orders_count: previousOrdersCount,
      is_returning_customer: previousOrdersCount > 0,
      cash_to_collect: cashToCollect,
    };
  });

  const driverMap = new Map();
  let driverPendingCashTotal = 0;
  for (const ord of list) {
    if (ord.driver_cash_status === 'pending_driver' && ord.cash_to_collect > 0) {
      driverPendingCashTotal += ord.cash_to_collect;
      const dName = (ord.carrier_name || 'Motorizado por asignar').trim();
      if (!driverMap.has(dName)) {
        driverMap.set(dName, { carrier_name: dName, pending_cash: 0, orders_count: 0, order_numbers: [] });
      }
      const d = driverMap.get(dName);
      d.pending_cash += ord.cash_to_collect;
      d.orders_count += 1;
      d.order_numbers.push(ord.order_number);
    }
  }

  // Última orden web reciente (MUC-* o RET-*) para notificación sonora en tiempo real en /pos
  const latestWebRes = await env.DB.prepare(
    `SELECT order_number, order_type, customer_name, total, created_at, order_state
     FROM orders
     WHERE order_type IN ('delivery', 'pickup')
     ORDER BY rowid DESC LIMIT 1`
  ).first();

  return jsonResponse({
    ok: true,
    active_deliveries_count: list.length,
    driver_pending_cash_total: driverPendingCashTotal,
    drivers_pending: Array.from(driverMap.values()),
    deliveries: list,
    latest_web_order: latestWebRes || null,
  });
}

// --- Liquidación de Efectivo Recibido de Motorizado en Caja (/api/pos/orders/settle-driver) ---
async function handlePosSettleDriver(request, env) {
  const user = await verifySession(request, env);
  if (!user) return jsonResponse({ ok: false, error: 'No autorizado.' }, 401);
  if (request.method !== 'POST') return jsonResponse({ ok: false, error: 'Method Not Allowed' }, 405);
  if (!env || !env.DB) return jsonResponse({ ok: false, error: 'Base de datos no disponible.' }, 500);
  await ensurePhase1Schema(env);

  const body = await request.json().catch(() => ({}));
  const orderNumber = String(body.order_number || '').trim();
  const carrierName = String(body.carrier_name || '').trim();
  const nowStr = getBogotaNowTimestamp();

  if (!orderNumber && !carrierName) {
    return jsonResponse({ ok: false, error: 'Indique order_number o carrier_name a liquidar.' }, 400);
  }

  if (orderNumber) {
    await env.DB.prepare(
      `UPDATE orders
       SET driver_cash_status = 'settled_to_box',
           driver_settled_at = ?,
           order_state = 'ORDER_DELIVERED',
           delivered_at = COALESCE(delivered_at, ?)
       WHERE order_number = ?`
    ).bind(nowStr, nowStr, orderNumber).run();
    return jsonResponse({ ok: true, order_number: orderNumber, settled_at: nowStr, message: 'Efectivo del domicilio recibido y cuadrado en caja.' });
  }

  if (carrierName === 'Motorizado por asignar') {
    await env.DB.prepare(
      `UPDATE orders
       SET driver_cash_status = 'settled_to_box',
           driver_settled_at = ?,
           order_state = 'ORDER_DELIVERED',
           delivered_at = COALESCE(delivered_at, ?)
       WHERE driver_cash_status = 'pending_driver' AND (carrier_name IS NULL OR carrier_name = '')`
    ).bind(nowStr, nowStr).run();
  } else {
    await env.DB.prepare(
      `UPDATE orders
       SET driver_cash_status = 'settled_to_box',
           driver_settled_at = ?,
           order_state = 'ORDER_DELIVERED',
           delivered_at = COALESCE(delivered_at, ?)
       WHERE driver_cash_status = 'pending_driver' AND carrier_name = ?`
    ).bind(nowStr, nowStr, carrierName).run();
  }

  return jsonResponse({ ok: true, carrier_name: carrierName, settled_at: nowStr, message: `Efectivo de ${carrierName} recibido en caja.` });
}

// --- Aprobación en Caja y Despacho a Shipday (/api/pos/orders/approve-dispatch) ---
async function handlePosApproveDispatch(request, env) {
  const user = await verifySession(request, env);
  if (!user) return jsonResponse({ ok: false, error: 'No autorizado.' }, 401);
  if (request.method !== 'POST') return jsonResponse({ ok: false, error: 'Method Not Allowed' }, 405);
  if (!env || !env.DB) return jsonResponse({ ok: false, error: 'Base de datos no disponible.' }, 500);
  await ensurePhase1Schema(env);

  const body = await request.json().catch(() => ({}));
  const orderNumber = String(body.order_number || '').trim();
  if (!orderNumber) return jsonResponse({ ok: false, error: 'Indique order_number.' }, 400);

  const ord = await env.DB.prepare('SELECT * FROM orders WHERE order_number = ? LIMIT 1').bind(orderNumber).first();
  if (!ord) return jsonResponse({ ok: false, error: 'Pedido no encontrado.' }, 404);
  if (!['PENDING_PAYMENT', 'PENDING_APPROVAL', 'PENDING_DISPATCH'].includes(ord.order_state)) {
    return jsonResponse({ ok: false, error: `El pedido #${orderNumber} ya fue procesado (${ord.order_state}).` }, 400);
  }

  const storeSettings = await getStoreSettings(env);
  let items = [];
  try { items = JSON.parse(ord.items_json || '[]'); } catch {}
  let payDetails = {};
  try { payDetails = JSON.parse(ord.payment_details || '{}') || {}; } catch {}

  const isCash = ord.payment_method === 'efectivo';
  const isTransfer = ord.payment_method === 'transferencia';
  const nextPaymentStatus = isTransfer ? 'paid' : 'pending';
  const nextDriverCashStatus = isCash ? 'pending_driver' : 'na';
  const nowStr = getBogotaNowTimestamp();

  let targetCarrierId = FALLBACK_CARRIER_ID;
  let targetCarrierName = 'Motorizado Mucadele';
  try {
    const defCarrier = await env.DB.prepare('SELECT id, name FROM carriers WHERE is_default = 1 LIMIT 1').first();
    if (defCarrier && defCarrier.id) {
      targetCarrierId = Number(defCarrier.id);
      targetCarrierName = defCarrier.name;
    }
  } catch {}

  let shipdayOrderId = null;
  let trackingLink = null;
  let assigned = false;
  let finalCarrierId = null;
  let finalCarrierName = null;
  let finalOrderState = 'DISPATCHED_LOCAL';

  if (Number(storeSettings.shipday_enabled) === 1 && env.SHIPDAY_API_KEY) {
    const nowBogota = new Date(Date.now() - 5 * 60 * 60 * 1000);
    const eta = new Date(nowBogota.getTime() + 25 * 60 * 1000);
    const expectedDeliveryDate = eta.toISOString().slice(0, 10);
    const expectedDeliveryTime = eta.toISOString().slice(11, 19);

    const payLabel = isCash
      ? 'Efectivo'
      : isTransfer
      ? 'Transferencia / Bre-B (VERIFICADA EN CAJA)'
      : 'Datáfono';
    const combinedInstructions = [
      '[DOMICILIO APROBADO EN CAJA]',
      `Pago: ${payLabel} | Total COP $${Number(ord.total || 0).toLocaleString('es-CO')}`,
      payDetails.deliveryInstruction ? String(payDetails.deliveryInstruction) : '',
      ord.customer_doc ? `Verificar CC ${ord.customer_doc} física (+18).` : 'Verificar mayoría de edad (+18).',
    ]
      .filter(Boolean)
      .join(' · ');

    const headers = {
      Authorization: `Basic ${env.SHIPDAY_API_KEY}`,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    };

    try {
      const insertResp = await fetch(`${SHIPDAY_API_URL}/orders`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          orderNumber,
          customerName: ord.customer_name,
          customerAddress: ord.customer_address,
          customerEmail: 'cliente@mucadele.com',
          customerPhoneNumber: normalizeColombianPhone(ord.customer_phone),
          restaurantName: STORE_CONFIG.name,
          restaurantAddress: storeSettings.store_address || STORE_CONFIG.address,
          restaurantPhoneNumber: STORE_CONFIG.phoneNumber,
          pickupLatitude: STORE_CONFIG.latitude,
          pickupLongitude: STORE_CONFIG.longitude,
          expectedDeliveryDate,
          expectedDeliveryTime,
          deliveryInstruction: combinedInstructions,
          orderItem: items.map((it) => ({
            name: it.name,
            unitPrice: Number(it.unitPrice ?? it.price ?? 0),
            quantity: Number(it.quantity || 1),
          })),
          totalOrderCost: Number(ord.total || 0),
          deliveryFee: Number(ord.delivery_fee || 0),
          tips: 0,
          tax: 0,
          discountAmount: 0,
          paymentMethod: isCash ? 'cash' : 'credit_card',
        }),
      });
      const insertData = await insertResp.json().catch(() => ({}));
      if (insertResp.ok && insertData.success !== false) {
        shipdayOrderId = insertData.orderId || insertData.id || null;
        trackingLink = insertData.trackingLink || null;
        finalOrderState = 'CREATED';

        if (shipdayOrderId && targetCarrierId) {
          try {
            const assignResp = await fetch(`${SHIPDAY_API_URL}/orders/assign/${shipdayOrderId}/${targetCarrierId}`, {
              method: 'PUT',
              headers,
            });
            if (assignResp.ok) {
              assigned = true;
              finalCarrierId = targetCarrierId;
              finalCarrierName = targetCarrierName;
              finalOrderState = 'ASSIGNED';
            }
          } catch {}
        }
      }
    } catch (err) {
      console.error('Error despachando orden aprobada a Shipday:', err);
    }
  }

  payDetails.approvedBy = user.username;
  payDetails.approvedAt = nowStr;

  await env.DB.prepare(
    `UPDATE orders
     SET shipday_order_id = COALESCE(?, shipday_order_id),
         tracking_link = COALESCE(?, tracking_link),
         carrier_id = COALESCE(?, carrier_id),
         carrier_name = COALESCE(?, carrier_name),
         order_state = ?,
         payment_status = ?,
         driver_cash_status = ?,
         payment_details = ?
     WHERE order_number = ?`
  )
    .bind(
      shipdayOrderId ? String(shipdayOrderId) : null,
      trackingLink,
      finalCarrierId,
      finalCarrierName,
      finalOrderState,
      nextPaymentStatus,
      nextDriverCashStatus,
      JSON.stringify(payDetails),
      orderNumber
    )
    .run();

  return jsonResponse({
    ok: true,
    order_number: orderNumber,
    order_state: finalOrderState,
    shipday_order_id: shipdayOrderId,
    assigned,
    carrier_name: finalCarrierName,
    tracking_link: trackingLink,
    message: shipdayOrderId
      ? `Pedido #${orderNumber} aprobado y enviado a Shipday.`
      : `Pedido #${orderNumber} aprobado para despacho local.`,
  });
}

// --- Cancelación de Pedido Web y Devolución Automática de Stock (/api/pos/orders/cancel) ---
async function handlePosCancelOrder(request, env) {
  const user = await verifySession(request, env);
  if (!user) return jsonResponse({ ok: false, error: 'No autorizado.' }, 401);
  if (request.method !== 'POST') return jsonResponse({ ok: false, error: 'Method Not Allowed' }, 405);
  if (!env || !env.DB) return jsonResponse({ ok: false, error: 'Base de datos no disponible.' }, 500);
  await ensurePhase1Schema(env);

  const body = await request.json().catch(() => ({}));
  const orderNumber = String(body.order_number || '').trim();
  const reason = String(body.reason || 'Cancelado en caja antes de despacho').trim();
  if (!orderNumber) return jsonResponse({ ok: false, error: 'Indique order_number.' }, 400);

  const ord = await env.DB.prepare('SELECT * FROM orders WHERE order_number = ? LIMIT 1').bind(orderNumber).first();
  if (!ord) return jsonResponse({ ok: false, error: 'Pedido no encontrado.' }, 404);
  if (ord.order_state === 'CANCELLED') {
    return jsonResponse({ ok: false, error: `El pedido #${orderNumber} ya está cancelado.` }, 400);
  }
  if (ord.order_state === 'ORDER_DELIVERED') {
    return jsonResponse({ ok: false, error: `No se puede cancelar un pedido ya entregado.` }, 400);
  }

  let items = [];
  try { items = JSON.parse(ord.items_json || '[]'); } catch {}
  let payDetails = {};
  try { payDetails = JSON.parse(ord.payment_details || '{}') || {}; } catch {}

  const restoreMap = new Map();
  if (items.length > 0) {
    const ids = items.map((i) => i.id).filter(Boolean);
    if (ids.length > 0) {
      const ph = ids.map(() => '?').join(', ');
      const prodRes = await env.DB.prepare(`SELECT id, name, stock, kit_items_json FROM products WHERE id IN (${ph})`)
        .bind(...ids)
        .all();
      const prodMap = new Map((prodRes.results || []).map((p) => [p.id, p]));
      for (const it of items) {
        const p = prodMap.get(it.id);
        const qty = Number(it.quantity || 0);
        if (!p || qty <= 0) continue;
        const kit = parseKitItems(p.kit_items_json);
        if (kit.length > 0) {
          for (const c of kit) {
            const add = qty * Number(c.qty || 1);
            restoreMap.set(c.product_id, (restoreMap.get(c.product_id) || 0) + add);
          }
        } else {
          restoreMap.set(p.id, (restoreMap.get(p.id) || 0) + qty);
        }
      }
    }
  }

  const nowStr = getBogotaNowTimestamp();
  const stmts = [];
  const kardexEntries = [];
  for (const [physId, addQty] of restoreMap.entries()) {
    const cur = await env.DB.prepare('SELECT id, name, stock FROM products WHERE id = ?').bind(physId).first();
    if (!cur) continue;
    const prevStock = Number(cur.stock || 0);
    const nextStock = prevStock + addQty;
    stmts.push(
      env.DB.prepare('UPDATE products SET stock = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?').bind(nextStock, physId)
    );
    kardexEntries.push({
      product_id: physId,
      product_name: cur.name,
      movement_type: 'cancel_return',
      qty_delta: addQty,
      stock_before: prevStock,
      stock_after: nextStock,
      reference_id: orderNumber,
      notes: reason,
      username: user.username,
    });
  }

  payDetails.cancelledBy = user.username;
  payDetails.cancelledAt = nowStr;
  payDetails.cancelReason = reason;

  stmts.push(
    env.DB.prepare(
      `UPDATE orders
       SET order_state = 'CANCELLED',
           payment_status = 'cancelled',
           driver_cash_status = 'na',
           payment_details = ?
       WHERE order_number = ?`
    ).bind(JSON.stringify(payDetails), orderNumber)
  );

  await env.DB.batch(stmts);
  if (kardexEntries.length > 0) {
    await recordInventoryMovements(env, kardexEntries);
  }

  return jsonResponse({
    ok: true,
    order_number: orderNumber,
    restored_items: restoreMap.size,
    message: `Pedido #${orderNumber} cancelado y stock devuelto al inventario.`,
  });
}

export default {
  async fetch(request, env) {
    try {
      const response = await this.handleRequest(request, env);
      return withSecurityHeaders(response);
    } catch (err) {
      return withSecurityHeaders(
        jsonResponse({ ok: false, error: 'Internal Server Error: ' + err.message }, 500)
      );
    }
  },

  async handleRequest(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    if (request.method === 'OPTIONS' && path.startsWith('/api/')) {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    if (path === '/api/login') {
      return handleServerLogin(request, env);
    }

    if (path === '/api/logout') {
      return handleServerLogout(request);
    }

    if (path === '/api/auth') {
      return handleAuth(request, env);
    }

    if (path === '/api/catalog') {
      return handleCatalog(request, env);
    }

    if (path === '/api/admin/products') {
      return handleAdminProducts(request, env);
    }

    if (path === '/api/admin/suppliers') {
      return handleAdminSuppliers(request, env);
    }

    if (path === '/api/admin/purchase-orders') {
      return handleAdminPurchaseOrders(request, env);
    }

    if (path === '/api/admin/carriers') {
      return handleAdminCarriers(request, env);
    }

    if (path === '/api/admin/customers') {
      return handleAdminCustomers(request, env);
    }

    if (path === '/api/admin/scan-invoice') {
      return handleAdminScanInvoice(request, env);
    }

    if (path === '/api/admin/apply-invoice') {
      return handleAdminApplyInvoice(request, env);
    }

    if (path.startsWith('/api/pos/shift')) {
      return handlePosShift(request, env);
    }

    if (path === '/api/customers') {
      return handleCustomers(request, env);
    }

    if (path === '/api/customers/settle-balance') {
      return handleSettleLegacyBalance(request, env);
    }

    if (path === '/api/admin/users') {
      return handleAdminUsers(request, env);
    }

    if (path === '/api/settings') {
      return handleStoreSettings(request, env, false);
    }

    if (path === '/api/admin/settings') {
      return handleStoreSettings(request, env, true);
    }

    if (path === '/api/admin/alegra/sync') {
      return handleAdminAlegraSync(request, env);
    }

    if (path === '/api/admin/kardex') {
      return handleAdminKardex(request, env);
    }

    if (path === '/api/pos/dispatch-monitor') {
      return handlePosDispatchMonitor(request, env);
    }

    if (path === '/api/pos/orders/settle-driver') {
      return handlePosSettleDriver(request, env);
    }

    if (path === '/api/pos/orders/approve-dispatch') {
      return handlePosApproveDispatch(request, env);
    }

    if (path === '/api/pos/orders/cancel') {
      return handlePosCancelOrder(request, env);
    }

    if (path === '/api/shipping/estimate') {
      return handleShippingEstimate(request, env);
    }

    if (path.startsWith('/api/admin/orders/')) {
      return handleShipdayOrderActions(request, env);
    }

    if (path.startsWith('/api/admin/dian/')) {
      return handleAdminDian(request, env);
    }

    if (path === '/api/webhooks/shipday') {
      return handleShipdayWebhook(request, env);
    }

    if (path === '/api/order') {
      if (request.method === 'GET') return handleOrderGet(request, env);
      if (request.method === 'POST') return handleOrderPost(request, env);
      if (request.method === 'PATCH') return handleOrderPatch(request, env);
      return new Response('Method Not Allowed', { status: 405 });
    }

    // Protección estricta en el Edge con normalización de rutas y slashes
    if (isProtectedPath(path)) {
      const user = await verifySession(request, env);
      if (!user) {
        if (path.toLowerCase().endsWith('.js')) {
          return new Response('// Unauthorized', {
            status: 401,
            headers: { 'Content-Type': 'application/javascript', 'Cache-Control': 'no-store' },
          });
        }
        return renderServerLoginPage(sanitizeRedirectPath(path, '/pos.html'));
      }

      // Si el rol es cajero y pretende entrar a las pantallas de administración de inventarios/precios
      const normPath = path.toLowerCase().replace(/\/+$/, '') || '/';
      if (!isAdminUser(user) && (normPath === '/admin' || normPath === '/admin.html' || normPath.startsWith('/admin/'))) {
        return new Response(null, {
          status: 303,
          headers: {
            Location: '/pos?denied=admin',
            'Cache-Control': 'no-store',
          },
        });
      }

      const assetResp = await env.ASSETS.fetch(request);
      const headers = new Headers(assetResp.headers);
      headers.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
      return new Response(assetResp.body, {
        status: assetResp.status,
        statusText: assetResp.statusText,
        headers,
      });
    }

    return env.ASSETS.fetch(request);
  },
};


export interface Product {
  id: number;
  name: string;
  price: number;
  rating: number;
  sold: string;
  image: string;
  description: string;
  category: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Bendera One Piece",
    price: 25000,
    rating: 4.8,
    sold: "2.1rb",
    image: "/uploads/4562cbae-64ed-4c13-a1a1-ab0cf22036b7.png",
    description: "Bendera One Piece original dengan kualitas premium. Bahan polyester tahan lama dan warna tidak mudah pudar. Cocok untuk hut 17 an. Yang ga nonton One Piece Dilarang beli",
    category: "Aksesoris Anime"
  },
  {
    id: 2,
    name: "Garam Ruqyah",
    price: 50000,
    rating: 4.9,
    sold: "5.2rb",
    image: "/uploads/a6b9b21d-b232-4231-a2df-9219ef2ba236.png",
    description: "Garam ruqyah berkualitas tinggi diambil langsung dari Palung Mariana. Telah diruqyah dengan bacaan Al-Quran. Kemasan praktis dan higienis.",
    category: "Kesehatan & Spiritual"
  },
  {
    id: 3,
    name: "Ijazah Jokowi",
    price: 1500000,
    rating: 5.0,
    sold: "1",
    image: "/uploads/26e1285c-5b04-40a0-83bd-7e9f019ad02b.png",
    description: "Ini si no komen",
    category: "Koleksi Vintage"
  },
  {
    id: 4,
    name: "Iphone 969 ProMax",
    price: 96969969,
    rating: 4.7,
    sold: "832",
    image: "/uploads/a5f4a8ba-ba8d-44b1-bb3c-98c5c5e476fc.png",
    description: "Iphone 969 Pro Max dengan Ram 90 GB dan Memory 969 GB",
    category: "Aksesoris Gadget"
  },
  {
    id: 5,
    name: "Job Application Letter",
    price: 0,
    rating: 4.5,
    sold: "1.5rb",
    image: "/uploads/459680b5-beed-4f47-99a3-272575f1323b.png",
    description: "IHHHH TAKOTTTNYEEE.... Khusus barang ini gratis, langsung aja checkout sebanyak - banyaknya",
    category: "Template Dokumen"
  },
  {
    id: 6,
    name: "Mesin Potong Rumput Boboboiy",
    price: 20000000,
    rating: 4.6,
    sold: "456",
    image: "/uploads/d37c169c-6837-4bdc-aa4e-13dbdc7134c2.png",
    description: "Ini barang langka dan gabisa anda temuin dimana mana, mesin potong rumput otomatis tanpa listrik dan baterai",
    category: "Dekorasi & Koleksi"
  },
  {
    id: 7,
    name: "Piala M7",
    price: 50000000,
    rating: 4.9,
    sold: "12",
    image: "/uploads/28dcd36b-cddb-43f3-aef1-4c627fa3b2a5.png",
    description: "Ini juga barang langka yang ada di toko ini, RRQ, ONIC aja blom punya",
    category: "Trophy & Penghargaan"
  },
  {
    id: 8,
    name: "Robot Polisi",
    price: 1000000000,
    rating: 4.4,
    sold: "298",
    image: "/uploads/d15c59c7-c128-47eb-b886-3258c21968db.png",
    description: "Robot Polisi Indonesia dengan desain futuristik.",
    category: "Poster & Print"
  },
  {
    id: 9,
    name: "Sound Horeg Fullset",
    price: 3999999,
    rating: 4.8,
    sold: "3",
    image: "/uploads/6a5958b6-041f-49bd-8ae2-29f7ba3398e6.png",
    description: "Cocok untuk anda yang susah bangun tidur, dan sulit mendengar",
    category: "Kendaraan Modifikasi"
  },
  {
    id: 10,
    name: "Tiket VIP Film Merah Putih",
    price: 40000,
    rating: 4.3,
    sold: "567",
    image: "/uploads/0d2f965c-39a5-4c40-84a5-9059b8255b5e.png",
    description: "Orang yg ngehujat animasi merah putih one for all, mungkin dia belum nonton langsung animasinya. Belum tau sebagus dan se asik apa nonton merah putih one for all. Salah satunya gw, yg awalnya gw ngira kalau merah putih one for all ga seru dan jelek malah jadi suka. Semua yg udah nonton animasi merah putih one for all pasti sependapat sama gw. ini adalah \"the great Masterpiece\" movie all of time ketika gw menonton film ini berasa seperti masuk kedalam dunia nya yang penuh dengan keindahan yang tak terbendung, bahkan fim sekelas Disney aja Masi belum cukup untuk menandingi The great Masterpiece ini",
    category: "Poster & Print"
  },
  {
    id: 11,
    name: "Jungler Idaman",
    price: 500,
    rating: 2.3,
    sold: "0",
    image: "/uploads/WhatsApp Image 2025-08-14 at 3.54.09 PM.jpeg",
    description: "Jungler Indomaret, tukang tidur, dia jual es kelapa muda 5k... minat cod pekanbaru dan sekitarya",
    category: "human pekanbaru"
  }
];

export const banners = [
  {
    id: 1,
    title: "Toko Madura",
    subtitle: "Serba Ada",
    image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&h=300&fit=crop"
  },
  {
    id: 2,
    title: "Gratis Ongkir",
    subtitle: "Belanja sepuasnya",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=300&fit=crop"
  },
  {
    id: 3,
    title: "Gada Diskon",
    subtitle: "Toko madura udh paling murah😁👌",
    image: "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=800&h=300&fit=crop"
  }
];
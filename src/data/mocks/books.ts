/**
 * Sahte kitap verisi.
 *
 * Kitap adları ve yazar adları özel isim olduğu için çeviri dosyalarına konmaz; gerçek backend'den de
 * bu şekilde, kitabın kendi dilinde gelecektir. Kapak renkleri tema değil veri olduğundan burada hex tutulur.
 */
import type { Book } from '@/services/api/types';

/** Mock kitap listesi (en az 20 kayıt). */
export const MOCK_BOOKS: readonly Book[] = [
  { id: 'b01', title: 'Çalıkuşu', author: 'Reşat Nuri Güntekin', pageCount: 544, status: 'read', rating: 5, note: 'Feride unutulmaz bir karakter.', addedAt: '2024-01-08T00:00:00.000Z', coverColor: '#7F1D1D' },
  { id: 'b02', title: 'Kürk Mantolu Madonna', author: 'Sabahattin Ali', pageCount: 160, status: 'read', rating: 5, note: '', addedAt: '2024-01-20T00:00:00.000Z', coverColor: '#1E3A8A' },
  { id: 'b03', title: 'İnce Memed', author: 'Yaşar Kemal', pageCount: 436, status: 'reading', rating: null, note: '', addedAt: '2024-02-02T00:00:00.000Z', coverColor: '#365314' },
  { id: 'b04', title: 'Saatleri Ayarlama Enstitüsü', author: 'Ahmet Hamdi Tanpınar', pageCount: 382, status: 'toRead', rating: null, note: '', addedAt: '2024-02-14T00:00:00.000Z', coverColor: '#78350F' },
  { id: 'b05', title: 'Tutunamayanlar', author: 'Oğuz Atay', pageCount: 724, status: 'toRead', rating: null, note: '', addedAt: '2024-02-28T00:00:00.000Z', coverColor: '#312E81' },
  { id: 'b06', title: 'Benim Adım Kırmızı', author: 'Orhan Pamuk', pageCount: 472, status: 'read', rating: 4, note: 'Minyatür sanatı üzerine harika.', addedAt: '2024-03-05T00:00:00.000Z', coverColor: '#991B1B' },
  { id: 'b07', title: 'Aylak Adam', author: 'Yusuf Atılgan', pageCount: 160, status: 'toRead', rating: null, note: '', addedAt: '2024-03-17T00:00:00.000Z', coverColor: '#374151' },
  { id: 'b08', title: 'Sefiller', author: 'Victor Hugo', pageCount: 1463, status: 'reading', rating: null, note: 'Uzun ama değer.', addedAt: '2024-04-01T00:00:00.000Z', coverColor: '#1F2937' },
  { id: 'b09', title: '1984', author: 'George Orwell', pageCount: 328, status: 'read', rating: 5, note: '', addedAt: '2024-04-12T00:00:00.000Z', coverColor: '#B91C1C' },
  { id: 'b10', title: 'Animal Farm', author: 'George Orwell', pageCount: 112, status: 'read', rating: 4, note: '', addedAt: '2024-04-20T00:00:00.000Z', coverColor: '#166534' },
  { id: 'b11', title: 'Pride and Prejudice', author: 'Jane Austen', pageCount: 432, status: 'toRead', rating: null, note: '', addedAt: '2024-05-03T00:00:00.000Z', coverColor: '#9D174D' },
  { id: 'b12', title: 'Suç ve Ceza', author: 'Fyodor Dostoyevski', pageCount: 687, status: 'reading', rating: null, note: '', addedAt: '2024-05-15T00:00:00.000Z', coverColor: '#44403C' },
  { id: 'b13', title: 'Simyacı', author: 'Paulo Coelho', pageCount: 184, status: 'read', rating: 3, note: '', addedAt: '2024-05-29T00:00:00.000Z', coverColor: '#B45309' },
  { id: 'b14', title: 'Dune', author: 'Frank Herbert', pageCount: 896, status: 'toRead', rating: null, note: '', addedAt: '2024-06-10T00:00:00.000Z', coverColor: '#92400E' },
  { id: 'b15', title: 'The Hobbit', author: 'J. R. R. Tolkien', pageCount: 310, status: 'read', rating: 5, note: '', addedAt: '2024-06-22T00:00:00.000Z', coverColor: '#14532D' },
  { id: 'b16', title: 'Beyaz Diş', author: 'Jack London', pageCount: 298, status: 'toRead', rating: null, note: '', addedAt: '2024-07-04T00:00:00.000Z', coverColor: '#0C4A6E' },
  { id: 'b17', title: 'Küçük Prens', author: 'Antoine de Saint-Exupéry', pageCount: 96, status: 'read', rating: 4, note: '', addedAt: '2024-07-18T00:00:00.000Z', coverColor: '#1D4ED8' },
  { id: 'b18', title: 'Yüzyıllık Yalnızlık', author: 'Gabriel García Márquez', pageCount: 417, status: 'toRead', rating: null, note: '', addedAt: '2024-08-01T00:00:00.000Z', coverColor: '#A16207' },
  { id: 'b19', title: 'Sapiens', author: 'Yuval Noah Harari', pageCount: 498, status: 'reading', rating: null, note: '', addedAt: '2024-08-15T00:00:00.000Z', coverColor: '#0F766E' },
  { id: 'b20', title: 'Fahrenheit 451', author: 'Ray Bradbury', pageCount: 256, status: 'toRead', rating: null, note: '', addedAt: '2024-09-02T00:00:00.000Z', coverColor: '#C2410C' },
  { id: 'b21', title: 'Dönüşüm', author: 'Franz Kafka', pageCount: 104, status: 'read', rating: 4, note: '', addedAt: '2024-09-19T00:00:00.000Z', coverColor: '#4C1D95' },
  { id: 'b22', title: 'Huzur', author: 'Ahmet Hamdi Tanpınar', pageCount: 432, status: 'toRead', rating: null, note: '', addedAt: '2024-10-06T00:00:00.000Z', coverColor: '#155E75' },
  { id: 'b23', title: 'Kuyucaklı Yusuf', author: 'Sabahattin Ali', pageCount: 240, status: 'toRead', rating: null, note: '', addedAt: '2024-10-21T00:00:00.000Z', coverColor: '#3F6212' },
  { id: 'b24', title: 'Fareler ve İnsanlar', author: 'John Steinbeck', pageCount: 112, status: 'read', rating: 4, note: '', addedAt: '2024-11-11T00:00:00.000Z', coverColor: '#57534E' },
];

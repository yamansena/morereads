/**
 * Servis katmanı yapılandırması.
 */

/**
 * Mock servislerin yapay gecikmesi (ms).
 * Uygulamada yükleme durumlarının gerçekten görülebilmesi için gecikme eklenir; testlerde
 * zamanlayıcılarla uğraşmamak için sıfırdır.
 */
export const MOCK_DELAY_MS = process.env.NODE_ENV === 'test' ? 0 : 350;

/**
 * Başarısız sorguların yeniden deneme sayısı.
 * Testlerde kapalıdır ki hata durumu beklemeden görünsün.
 */
export const QUERY_RETRY: number | false = process.env.NODE_ENV === 'test' ? false : 2;

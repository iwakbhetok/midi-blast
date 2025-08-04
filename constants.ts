
import { Message } from './types';

export const INITIAL_MESSAGE: Message = {
    id: 1,
    sender: 'ai',
    type: 'text',
    content: "Hallo, Kak! 👋👋\n\nSudah siap masak dengan bahan-bahan yang ada di rumah? Kirim foto atau daftar bahan di kulkas kamu, dan kami akan bantu temukan resep mudah dan cepat yang bisa kamu buat!",
    image: '/assets/images/alfamidi-wa-blast.jpg',
};

export const createFeedbackMessage = (recipeName: string): Omit<Message, 'id'> => ({
    sender: 'ai',
    type: 'text',
    content: `Hai, Kak! ${recipeName} pasti enak banget! 😋 Gimana, mau coba resep lain? Kalau masih ada bahan lain di kulkas, kirim aja fotonya, dan aku bantu cari resep enak lainnya. Atau, langsung aja beli bahan lain yang kamu butuhkan di Alfamidi Kriing! 🛒`
});

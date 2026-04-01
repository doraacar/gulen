import { CartItem } from '../components/ShoppingCart';

export const generateWhatsAppCheckoutLink = (cartItems: CartItem[]): string => {
  const phoneNumber = '905465768639';

  const productList = cartItems
    .map(item => `${item.name} x${item.quantity}`)
    .join(', ');

  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const message = `Merhaba Gülen Doğa! Şu ürünleri sipariş etmek istiyorum: ${productList}. Toplam Tutar: ${totalPrice}₺. Bilgi alabilir miyim?`;

  const encodedMessage = encodeURIComponent(message);

  return `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
};

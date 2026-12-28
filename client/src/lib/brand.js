// Store identity in one place: name, contact and logo used across the site,
// the thermal receipt and the WhatsApp nota.
export const BRAND = {
  name: 'Eve Laundry',
  tagline: 'Fresh clothes everyday',
  logo: '/logo-eve-laundry-320.webp',
  address: 'Jl. Raya Menganti 11 No. 14, Surabaya',
  addressShort: 'Raya Menganti 11 No. 14',
  city: 'Surabaya',
  phoneDisplay: '0811-353-585',
  phoneTel: '0811353585',
  waNumber: '62811353585',
  email: 'evelaundrysurabaya@gmail.com',
};

export const waLink = (text) =>
  `https://wa.me/${BRAND.waNumber}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

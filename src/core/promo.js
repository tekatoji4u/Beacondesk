import { h } from './ui.js';
import LOGO from '../../public/promo/ngoc-ut.webp?url';

// Dòng quảng cáo chạy ngang dưới tiêu đề. Sửa nội dung, liên kết ở đây.
const PHONE = '0939024202';
const ZALO = 'https://zalo.me/' + PHONE;
// TODO: thay bằng đường dẫn trang Facebook thật của Ngọc Út.
const FACEBOOK = 'https://www.facebook.com/';
const TEXT = [
  'Ngọc Út – Hải sản Gành Hào',
  'Chuyên SỈ & LẺ hàng KHÔ, 1 NẮNG & hải sản tươi sống',
  'Cá đù, cá đù bông, lưỡi trâu, cá bống, cá úc, cá sặc bổi, cá ngát, cá chỉ vàng, cá mối, cá hố, cá kèo khô, tôm tít khô, mực khô, tôm khô…',
  'Hàng nhà làm, không qua trung gian',
  'Bảo đảm an toàn vệ sinh thực phẩm, không chất bảo quản',
];

const ext = { target: '_blank', rel: 'noopener noreferrer' };

export function promoBar() {
  // Nội dung lặp 2 lần để chữ chạy nối đuôi liền mạch; bản thứ hai ẩn với trình đọc màn hình.
  const run = (hidden) => h('div', { class: 'promo-run', 'aria-hidden': hidden ? 'true' : null },
    TEXT.map((t) => h('span', null, t)),
    h('a', { class: 'promo-phone', href: ZALO, ...ext, tabindex: hidden ? '-1' : null, title: 'Nhắn Zalo cho Ngọc Út' }, '☎ Ngọc Út: ' + PHONE + ' (Zalo)'));
  return h('aside', { class: 'promo', 'aria-label': 'Quảng cáo: Ngọc Út – Hải sản Gành Hào' },
    h('a', { class: 'promo-logo', href: FACEBOOK, ...ext, title: 'Trang Facebook Ngọc Út – Hải sản Gành Hào' }, h('img', { src: LOGO, alt: 'Logo Ngọc Út' })),
    h('div', { class: 'promo-track' }, h('div', { class: 'promo-belt' }, run(false), run(true))));
}

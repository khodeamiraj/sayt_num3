import type { Product } from './types';

export const products: Product[] = [
  {
    id: 'brake-pads-1',
    name: 'لنت ترمز سرامیکی',
    specifications: 'مناسب برای اکثر خودروهای سواری. گرد و غبار کم، عملکرد بی‌صدا. شامل سخت‌افزار.',
    price: 59.99,
    image: {
      src: 'https://picsum.photos/seed/101/600/400',
      alt: 'مجموعه‌ای از لنت‌های ترمز سرامیکی با کارایی بالا.',
      hint: 'لنت ترمز',
    },
  },
  {
    id: 'oil-filter-1',
    name: 'فیلتر روغن پریمیوم',
    specifications: 'تا ۱۰۰۰۰ مایل محافظت از موتور. ۹۹٪ راندمان فیلتراسیون.',
    price: 12.49,
    image: {
      src: 'https://picsum.photos/seed/102/600/400',
      alt: 'یک فیلتر روغن پریمیوم برای روغن مصنوعی.',
      hint: 'فیلتر روغن',
    },
  },
  {
    id: 'spark-plugs-1',
    name: 'شمع ایریدیوم',
    specifications: 'مجموعه ۴ عددی. نوک ایریدیوم برای احتراق بهتر و عمر طولانی‌تر.',
    price: 35.00,
    image: {
      src: 'https://picsum.photos/seed/103/600/400',
      alt: 'مجموعه‌ای از ۴ شمع ایریدیوم.',
      hint: 'شمع',
    },
  },
  {
    id: 'air-filter-1',
    name: 'فیلتر هوای موتور',
    specifications: 'افزایش اسب بخار و شتاب. قابل شستشو و استفاده مجدد.',
    price: 28.95,
    image: {
      src: 'https://picsum.photos/seed/104/600/400',
      alt: 'فیلتر هوای موتور با جریان بالا.',
      hint: 'فیلتر هوا',
    },
  },
  {
    id: 'headlight-bulb-1',
    name: 'لامپ چراغ جلو هالوژن',
    specifications: 'H11، بسته ۲ عددی. نور روشن‌تر در جاده بدون تابش خیره‌کننده اضافی.',
    price: 22.89,
    image: {
      src: 'https://picsum.photos/seed/105/600/400',
      alt: 'یک جفت لامپ چراغ جلو هالوژن H11.',
      hint: 'چراغ جلو خودرو',
    },
  },
  {
    id: 'windshield-wipers-1',
    name: 'تیغه برف‌پاک‌کن همه‌کاره',
    specifications: 'تیغه‌های ۲۶ اینچی و ۱۸ اینچی. پاک کردن بدون رد در تمام شرایط آب و هوایی.',
    price: 25.50,
    image: {
      src: 'https://picsum.photos/seed/106/600/400',
      alt: 'مجموعه‌ای از تیغه‌های برف‌پاک‌کن برای تمام شرایط آب و هوایی.',
      hint: 'تیغه برف‌پاک‌کن',
    },
  },
];

import type { Locale } from "@/i18n/config";
import { site } from "./site";

export type LegalSection = {
  heading: string;
  body: string[];
};

export type LegalDoc = {
  title: string;
  updated: string;
  backLabel: string;
  sections: LegalSection[];
};

export const legalDocs: Record<"terms" | "privacy", Record<Locale, LegalDoc>> = {
  terms: {
    en: {
      title: "Terms of Service",
      updated: "Last updated: December 2026",
      backLabel: "Back to home",
      sections: [
        {
          heading: "Made to Order & Natural Materials",
          body: [
            "Every LUC3NTTHINGS piece is handcrafted to order in Indonesia using natural rattan, solid timber, woven fabrics, and leather.",
            "Because natural cane and wood vary in grain, tone, and weave, subtle differences between photographs and your finished piece are normal and part of handmade craft.",
          ],
        },
        {
          heading: "Ordering & Deposit (DP)",
          body: [
            `Orders submitted through this website are confirmed directly with our team via WhatsApp (${site.whatsappDisplay}).`,
            "Production begins after we confirm material availability, production lead time, shipping cost, and receipt of your agreed down payment (DP).",
          ],
        },
        {
          heading: "Pricing & Custom Quotes",
          body: [
            "Retail prices shown on product pages are starting estimates in Indonesian Rupiah (IDR). Final pricing depends on your chosen rattan finish, upholstery fabric, custom dimensions, or commercial project volume.",
          ],
        },
        {
          heading: "Shipping & Delivery Inspection",
          body: [
            "Shipping rates and courier options are calculated manually via WhatsApp based on your delivery address and piece dimensions.",
            "Please inspect your furniture upon arrival and record an unboxing photo or video if any packaging damage is visible.",
          ],
        },
        {
          heading: "Cancellations & Defect Claims",
          body: [
            "Because each piece is made to your selected finish and fabric, deposits are non-refundable once production has started.",
            `If an item arrives damaged or defective, contact us within 48 hours of delivery via WhatsApp or ${site.email} with clear photos or video so we can arrange repair or replacement.`,
          ],
        },
        {
          heading: "Intellectual Property & Governing Law",
          body: [
            "All product designs, photography, and text on this site belong to LUC3NTTHINGS and may not be reproduced commercially without written permission.",
            "These terms are governed by the laws of the Republic of Indonesia.",
          ],
        },
      ],
    },
    id: {
      title: "Syarat & Ketentuan",
      updated: "Terakhir diperbarui: Desember 2026",
      backLabel: "Kembali ke beranda",
      sections: [
        {
          heading: "Dibuat Sesuai Pesanan & Material Alami",
          body: [
            "Setiap produk LUC3NTTHINGS dibuat secara manual sesuai pesanan di Indonesia menggunakan rotan alami, kayu solid, kain tenun, dan kulit.",
            "Karena rotan dan kayu alami memiliki serat serta corak warna yang unik, perbedaan halus antara foto katalog dan hasil akhir adalah hal wajar dari kriya buatan tangan.",
          ],
        },
        {
          heading: "Pemesanan & Uang Muka (DP)",
          body: [
            `Pesanan yang dikirim melalui situs ini dikonfirmasi langsung bersama tim kami via WhatsApp (${site.whatsappDisplay}).`,
            "Produksi dimulai setelah ketersediaan material, estimasi waktu pengerjaan, ongkos kirim, dan pembayaran DP yang disepakati telah dikonfirmasi.",
          ],
        },
        {
          heading: "Harga & Pesanan Proyek",
          body: [
            "Harga ritel yang tertera di halaman produk adalah estimasi awal dalam Rupiah (IDR). Harga akhir menyesuaikan pilihan warna rotan, jenis kain pelapis, ukuran custom, atau jumlah pesanan proyek komersial.",
          ],
        },
        {
          heading: "Pengiriman & Pemeriksaan Barang",
          body: [
            "Ongkos kirim dan pilihan ekspedisi dihitung secara manual via WhatsApp berdasarkan alamat tujuan dan dimensi barang.",
            "Mohon periksa kondisi furnitur saat diterima dan dokumentasikan dengan foto atau video unboxing apabila terlihat kerusakan pada kemasan.",
          ],
        },
        {
          heading: "Pembatalan & Klaim Kerusakan",
          body: [
            "Karena setiap produk dibuat khusus sesuai warna dan kain pilihan Anda, DP tidak dapat dikembalikan setelah proses produksi berjalan.",
            `Jika barang diterima dalam kondisi rusak atau cacat produksi, hubungi kami maksimal 48 jam setelah penerimaan melalui WhatsApp atau ${site.email} beserta foto/video agar kami dapat menindaklanjuti perbaikan atau penggantian.`,
          ],
        },
        {
          heading: "Hak Kekayaan Intelektual & Hukum yang Berlaku",
          body: [
            "Seluruh desain produk, foto, dan teks pada situs ini adalah milik LUC3NTTHINGS dan tidak diperkenankan digunakan untuk kepentingan komersial tanpa izin tertulis.",
            "Syarat dan ketentuan ini tunduk pada hukum Republik Indonesia.",
          ],
        },
      ],
    },
  },
  privacy: {
    en: {
      title: "Privacy Policy",
      updated: "Last updated: December 2026",
      backLabel: "Back to home",
      sections: [
        {
          heading: "Information You Share",
          body: [
            "When you check out or submit a custom inquiry, the name, address, city, and notes you enter are formatted into a WhatsApp message on your device and sent only when you choose to send it.",
            "If you subscribe to our newsletter, your email address is submitted directly to Mailchimp to send product launches and special offers.",
          ],
        },
        {
          heading: "Browser Local Storage",
          body: [
            "We store your selected cart items locally in your browser (localStorage) so your cart stays intact if you refresh the page. We do not use advertising trackers or third-party analytics cookies.",
          ],
        },
        {
          heading: "Third-Party Services",
          body: [
            "Messages sent via WhatsApp and email subscriptions managed through Mailchimp are subject to their respective privacy policies.",
          ],
        },
        {
          heading: "Contact & Data Requests",
          body: [
            `For questions or requests to update or remove your newsletter subscription or inquiry details, email ${site.email} or message us on WhatsApp (${site.whatsappDisplay}).`,
          ],
        },
      ],
    },
    id: {
      title: "Kebijakan Privasi",
      updated: "Terakhir diperbarui: Desember 2026",
      backLabel: "Kembali ke beranda",
      sections: [
        {
          heading: "Informasi yang Anda Bagikan",
          body: [
            "Saat melakukan checkout atau mengirim permintaan custom, nama, alamat, kota, dan catatan yang Anda isi diformat menjadi pesan WhatsApp di perangkat Anda dan hanya terkirim saat Anda menekan kirim.",
            "Jika Anda berlangganan newsletter, alamat email Anda dikirim langsung ke Mailchimp untuk menyampaikan peluncuran produk dan penawaran khusus.",
          ],
        },
        {
          heading: "Penyimpanan Lokal Browser",
          body: [
            "Kami menyimpan daftar keranjang belanja Anda secara lokal di browser (localStorage) agar tidak hilang saat halaman dimuat ulang. Kami tidak menggunakan pelacak iklan maupun cookie analitik pihak ketiga.",
          ],
        },
        {
          heading: "Layanan Pihak Ketiga",
          body: [
            "Percakapan melalui WhatsApp dan pengelolaan langganan email melalui Mailchimp tunduk pada kebijakan privasi masing-masing layanan.",
          ],
        },
        {
          heading: "Kontak & Permintaan Penghapusan Data",
          body: [
            `Untuk pertanyaan atau permintaan pembaruan maupun penghapusan data langganan atau pesanan, hubungi ${site.email} atau WhatsApp ${site.whatsappDisplay}.`,
          ],
        },
      ],
    },
  },
};

"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bolt,
  CalendarDays,
  CheckCircle2,
  CreditCard,
  Gamepad2,
  Gift,
  HeartPulse,
  Phone,
  ReceiptText,
  Search,
  ShieldCheck,
  Smartphone,
  UtensilsCrossed,
  WalletCards
} from "lucide-react";
import { BrandLogo } from "@/components/layout/brand-logo";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { serviceLinks } from "@/lib/catalog";
import { formatRupiah } from "@/lib/utils";

const heroBackground = "https://images.unsplash.com/photo-1556745757-8d76bdb6984b?auto=format&fit=crop&w=1800&q=80";

const brandLogos = {
  dana: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Logo_dana_blue.svg",
  telkomsel: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Telkomsel_2021_icon.svg",
  pln: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Logo_PLN.svg",
  bpjs: "https://commons.wikimedia.org/wiki/Special:Redirect/file/BPJS_Kesehatan_logo.svg",
  gopay: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Gopay_logo.svg",
  shopee: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Shopee.svg",
  kfc: "https://commons.wikimedia.org/wiki/Special:Redirect/file/KFC_logo.svg"
};

const quickTabs = [
  { label: "Pulsa", icon: Phone },
  { label: "Paket Data", icon: Smartphone },
  { label: "Token PLN", icon: Bolt },
  { label: "E-Wallet", icon: WalletCards },
  { label: "Voucher Makan", icon: UtensilsCrossed },
  { label: "BPJS", icon: HeartPulse },
  { label: "Voucher Game", icon: Gamepad2 }
];

const promos = [
  { title: "Cashback tagihan bulanan", text: "PLN, PDAM, BPJS, dan internet rumah", image: heroBackground, position: "bg-[58%_52%]" },
  { title: "Voucher makan favorit", text: "Diskon resto, coffee shop, dan paket hemat", image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80", position: "bg-[50%_54%]" },
  { title: "Top up e-wallet instan", text: "GoPay, OVO, DANA, ShopeePay", image: "https://images.unsplash.com/photo-1556741533-6e6a62bd8b49?auto=format&fit=crop&w=900&q=80", position: "bg-[58%_50%]" }
];

const recommendations = [
  { title: "Top Up DANA 100K", text: "Saldo DANA masuk ke nomor tujuan", price: formatRupiah(101000), logo: brandLogos.dana, tone: "from-[#118eea] to-[#0b66c3]", badge: "E-Wallet" },
  { title: "Pulsa Telkomsel 50K", text: "Pulsa reguler Telkomsel prabayar", price: formatRupiah(51000), logo: brandLogos.telkomsel, tone: "from-[#e31d24] to-[#7b1d6f]", badge: "Pulsa" },
  { title: "Token PLN 20K", text: "Token listrik PLN prabayar", price: formatRupiah(20500), logo: brandLogos.pln, tone: "from-[#ffd34f] to-[#15a7dd]", badge: "Utilitas" },
  { title: "BPJS Kesehatan", text: "Bayar iuran peserta BPJS", price: formatRupiah(42500), logo: brandLogos.bpjs, tone: "from-[#0a8f43] to-[#0b5fb8]", badge: "Tagihan" },
  { title: "GoPay 100K", text: "Top up GoPay real-time", price: formatRupiah(101000), logo: brandLogos.gopay, tone: "from-[#00aed6] to-[#007cae]", badge: "E-Wallet" },
  { title: "ShopeePay 50K", text: "Saldo belanja ShopeePay", price: formatRupiah(50500), logo: brandLogos.shopee, tone: "from-[#ee4d2d] to-[#f96d3d]", badge: "E-Wallet" },
  { title: "Voucher KFC 50K", text: "Voucher makanan resto cepat saji", price: formatRupiah(50000), logo: brandLogos.kfc, tone: "from-[#e4002b] to-[#191919]", badge: "Voucher Makanan" },
  { title: "Paket Data Telkomsel 10GB", text: "Internet bulanan Telkomsel", price: formatRupiah(65000), logo: brandLogos.telkomsel, tone: "from-[#ed1b2f] to-[#f7941d]", badge: "Data" }
];

const productHighlights = [
  { title: "Pulsa & Paket Data", text: "Telkomsel dan produk data operator lain", logos: [brandLogos.telkomsel], tone: "from-[#fff2f2] to-[#ffe1c7]" },
  { title: "PLN & Tagihan Rumah", text: "Token listrik, PLN, BPJS, dan tagihan rutin", logos: [brandLogos.pln, brandLogos.bpjs], tone: "from-[#fff6cd] to-[#dff7ff]" },
  { title: "E-Wallet & Pembayaran", text: "DANA, GoPay, ShopeePay, dan dompet digital", logos: [brandLogos.dana, brandLogos.gopay, brandLogos.shopee], tone: "from-[#e7f5ff] to-[#fff0e8]" },
  { title: "Voucher Makanan", text: "Voucher resto, cafe, minuman, dan paket hemat", logos: [brandLogos.kfc], tone: "from-[#fff1f2] to-[#f8fafc]" }
];

export function LandingPage() {
  return (
    <main className="min-h-screen bg-white text-slate-950 dark:bg-slate-950 dark:text-white">
      <TopNav />

      <section className="relative overflow-hidden bg-gradient-to-b from-white via-emerald-50/50 to-white pt-20 dark:from-slate-900 dark:via-slate-950 dark:to-slate-950">
        <div className="absolute inset-0 bg-cover bg-center opacity-95" style={{ backgroundImage: `url(${heroBackground})` }} />
        <div className="absolute inset-0 bg-gradient-to-b from-white/78 via-white/88 to-white dark:from-slate-950/78 dark:via-slate-950/88 dark:to-slate-950" />
        <div className="absolute inset-x-0 top-16 h-64 bg-[radial-gradient(circle_at_30%_20%,rgba(16,185,129,.20),transparent_34%),radial-gradient(circle_at_72%_22%,rgba(255,203,5,.22),transparent_28%)]" />
        <div className="pointer-events-none absolute left-[7%] top-36 hidden rounded-3xl bg-white/82 p-4 shadow-xl backdrop-blur md:block animate-float-soft">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-amber-300 text-emerald-600">
              <Bolt className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400">Token PLN</p>
              <p className="text-sm font-black text-slate-900">Berhasil dibeli</p>
            </div>
          </div>
        </div>
        <div className="pointer-events-none absolute right-[8%] top-40 hidden rounded-3xl bg-emerald-500 p-4 text-white shadow-xl md:block animate-drift-soft">
          <div className="flex items-center gap-3">
            <WalletCards className="h-8 w-8 text-yellow-300" />
            <div>
              <p className="text-xs font-bold text-white/70">Saldo reseller</p>
              <p className="text-sm font-black">{formatRupiah(1250000)}</p>
            </div>
          </div>
        </div>
        <div className="relative mx-auto max-w-7xl min-w-0 px-4 pb-14 pt-8">
          <motion.div initial={false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className="min-w-0 text-center">
            <p className="mx-auto mb-3 flex w-full max-w-[18rem] items-center justify-center gap-2 rounded-full bg-white px-3 py-1.5 text-center text-[11px] font-bold leading-snug text-emerald-600 shadow-sm dark:bg-white/10 dark:text-emerald-300 sm:max-w-max sm:text-sm">
              <Gift className="h-4 w-4 shrink-0" />
              <span className="min-w-0">Promo transaksi digital tersedia hari ini</span>
            </p>
            <h1 className="mx-0 w-[calc(100vw-3rem)] max-w-full text-balance text-[1.6rem] font-black leading-tight tracking-normal sm:mx-auto sm:w-auto sm:max-w-3xl sm:text-5xl"><span className="block sm:inline">Mau bayar apa</span> <span className="block sm:inline">hari ini?</span></h1>
            <p className="mx-auto mt-3 w-full max-w-[18rem] text-pretty text-sm leading-7 text-slate-600 dark:text-slate-300 sm:max-w-2xl sm:text-base">
              Pulsa, paket data, token PLN, tagihan, e-wallet, dan voucher makanan dalam satu tempat yang simpel.
            </p>
          </motion.div>

          <motion.div initial={false} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.5 }} className="mx-0 mt-8 w-[calc(100vw-3rem)] max-w-full min-w-0 sm:mx-auto sm:w-auto sm:max-w-5xl">
            <Card className="min-w-0 overflow-hidden rounded-[28px] border border-white/80 bg-white/90 shadow-[0_24px_70px_rgba(15,23,42,.16)] backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/90">
              <CardContent className="p-0">
                <div className="border-b px-4 py-3 sm:px-6">
                  <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
                    {quickTabs.map((tab, index) => (
                      <Link
                        key={tab.label}
                        href="/login"
                        className={`flex min-w-0 items-center gap-2 overflow-hidden rounded-2xl px-3 py-3 text-sm font-black transition sm:px-4 ${index === 0 ? "bg-emerald-500 text-white shadow-md shadow-emerald-500/20" : "bg-slate-100 text-slate-600 hover:bg-emerald-50 hover:text-emerald-600 dark:bg-slate-800 dark:text-slate-300"}`}
                      >
                        <tab.icon className="h-4 w-4" />
                        <span className="min-w-0 truncate">{tab.label}</span>
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="grid gap-3 p-4 sm:p-6 lg:grid-cols-[1.2fr_1fr_1fr_auto] lg:items-end">
                  <Field icon={<Phone className="h-5 w-5" />} label="Nomor pelanggan" value="08xx xxxx xxxx" />
                  <Field icon={<ReceiptText className="h-5 w-5" />} label="Produk" value="Pulsa Telkomsel 50K" />
                  <Field icon={<CalendarDays className="h-5 w-5" />} label="Estimasi proses" value="Real-time" />
                  <Button asChild className="h-[58px] rounded-2xl bg-amber-300 px-7 text-base font-black text-slate-950 hover:bg-amber-200">
                    <Link href="/login">
                      Cari Produk <Search className="h-5 w-5" />
                    </Link>
                  </Button>
                </div>

                <div className="border-t bg-emerald-50/70 px-4 py-3 text-sm font-semibold text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-300 sm:px-6">
                  Login untuk bayar langsung, cek invoice, dan pantau saldo transaksi.
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {promos.map((promo) => (
              <Card key={promo.title} className="group overflow-hidden rounded-3xl border-0 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:bg-slate-900">
                <CardContent className="p-0">
                  <div className={`relative h-32 bg-cover ${promo.position}`} style={{ backgroundImage: `url(${promo.image})` }}>
                    <div className="absolute inset-0 bg-gradient-to-br from-slate-950/12 via-transparent to-emerald-500/18" />
                    <div className="absolute left-4 top-4 grid h-10 w-10 place-items-center rounded-2xl bg-white/90 text-emerald-600 shadow-sm backdrop-blur">
                      <Gift className="h-5 w-5" />
                    </div>
                  </div>
                  <div className="p-5">
                    <p className="text-lg font-black text-slate-950 dark:text-white">{promo.title}</p>
                    <p className="mt-2 text-sm font-medium leading-6 text-muted-foreground">{promo.text}</p>
                    <Link href="/login" className="mt-4 inline-flex items-center gap-1 text-sm font-black text-emerald-600">
                      Ambil promo <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="layanan" className="mx-auto max-w-7xl px-4 py-12">
        <SectionHeader title="Layanan paling sering dipakai" action="Lihat semua" />
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {[...serviceLinks.slice(0, 6), { title: "Voucher Makanan", href: "/login", icon: UtensilsCrossed, category: "Kuliner", slug: "food-voucher" }].map((service) => (
            <Link key={service.title} href="/login" className="min-w-0 rounded-3xl border bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:border-emerald-400 hover:shadow-lg dark:bg-slate-900">
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950">
                <service.icon className="h-6 w-6" />
              </div>
              <p className="break-words font-black leading-snug">{service.title}</p>
              <p className="mt-1 break-words text-xs font-medium leading-snug text-muted-foreground">{service.category}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8">
        <SectionHeader title="Produk PPOB dan voucher makanan" action="Cek promo" />
          <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {recommendations.map((item) => (
            <Card key={item.title} className="overflow-hidden rounded-3xl border-0 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:bg-slate-900">
              <CardContent className="p-0">
                <div className="relative grid h-36 place-items-center border-b bg-slate-50 p-5 dark:bg-slate-950">
                  <span className="absolute left-5 top-4 inline-flex rounded-full bg-white px-3 py-1 text-[11px] font-black uppercase tracking-[0.12em] text-slate-500 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:ring-white/10">
                    {item.badge}
                  </span>
                  <div className="grid h-20 min-w-24 place-items-center rounded-2xl bg-white px-5 py-3 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-white/10">
                    <img src={item.logo} alt={`${item.title} logo`} className="max-h-14 max-w-[180px] object-contain" />
                  </div>
                </div>
                <div className="p-5">
                  <p className="font-black">{item.title}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{item.text}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <p className="font-black text-emerald-600">{item.price}</p>
                    <Button asChild size="sm" variant="outline" className="rounded-full">
                      <Link href="/login">Pilih</Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8">
        <SectionHeader title="Kategori produk lengkap" action="Lihat katalog" />
        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {productHighlights.map((item) => (
            <Card key={item.title} className="group overflow-hidden rounded-[28px] border-0 bg-white shadow-sm dark:bg-slate-900">
              <CardContent className="p-0">
                <div className="relative min-h-52 bg-white p-5 transition duration-500 group-hover:scale-[1.02] dark:bg-slate-900">
                  <div className="flex min-h-24 items-center justify-center gap-3">
                    {item.logos.map((logo) => (
                      <div key={logo} className="grid h-16 min-w-16 place-items-center rounded-2xl bg-slate-50 p-3 shadow-sm ring-1 ring-slate-200 dark:bg-slate-950 dark:ring-white/10">
                        <img src={logo} alt={`${item.title} logo`} className="max-h-10 max-w-24 object-contain" />
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 text-center">
                    <p className="text-lg font-black text-slate-950 dark:text-white">{item.title}</p>
                    <p className="mt-1 text-sm font-medium leading-5 text-slate-600 dark:text-slate-300">{item.text}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid gap-5 lg:grid-cols-[1.1fr_.9fr]">
          <Card className="overflow-hidden rounded-[32px] border bg-white shadow-sm dark:bg-slate-900">
            <CardContent className="relative min-h-[320px] p-6 sm:p-8">
              <div className="relative max-w-xl">
                <p className="text-sm font-black uppercase tracking-[0.18em] text-emerald-600">Belanja cepat</p>
                <h2 className="mt-3 text-3xl font-black tracking-normal sm:text-4xl">Semua produk digital yang sering dicari ada di satu halaman.</h2>
                <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">Dari pulsa harian sampai tagihan bulanan, user bisa langsung pilih kategori, isi nomor pelanggan, bayar, dan simpan invoice.</p>
                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {["Pulsa", "PLN", "PDAM", "BPJS", "E-Wallet", "Voucher Makan"].map((item) => (
                    <div key={item} className="rounded-2xl border bg-slate-50 p-3 text-sm font-black shadow-sm dark:bg-slate-950">{item}</div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4">
            {[
              ["01", "Pilih layanan", "Cari produk sesuai kebutuhan pelanggan."],
              ["02", "Isi nomor tujuan", "Validasi nomor pelanggan atau ID game."],
            ["03", "Bayar dan simpan invoice", "Saldo berubah otomatis dan invoice tercatat."]
            ].map(([num, title, text]) => (
              <Card key={num} className="overflow-hidden rounded-3xl border bg-white shadow-sm dark:bg-slate-900">
                <CardContent className="relative p-5">
                  <div className="relative flex items-start gap-4">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-emerald-500 text-sm font-black text-white">{num}</div>
                    <div>
                      <p className="font-black text-slate-950 dark:text-white">{title}</p>
                      <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">{text}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8">
        <SectionHeader title="Pilih kebutuhanmu" action="Mulai transaksi" />
        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[
            ["Voucher KFC", "Voucher makanan siap pakai di resto", brandLogos.kfc, "from-[#e4002b] to-[#191919]"],
            ["Token PLN", "Token listrik dan tagihan rumah", brandLogos.pln, "from-[#ffd34f] to-[#15a7dd]"],
            ["Paket Telkomsel", "Pulsa dan internet Telkomsel", brandLogos.telkomsel, "from-[#ed1b2f] to-[#f7941d]"],
            ["Saldo DANA", "Top up dompet digital DANA", brandLogos.dana, "from-[#118eea] to-[#0b66c3]"]
          ].map(([title, text, logo]) => (
            <Card key={title} className="group overflow-hidden rounded-[28px] border-0 shadow-sm">
              <CardContent className="relative min-h-64 bg-white p-5 dark:bg-slate-900">
                <div className="flex h-full min-h-56 flex-col items-center justify-between text-center">
                  <div className="grid h-24 min-w-24 place-items-center rounded-3xl bg-slate-50 p-4 shadow-sm ring-1 ring-slate-200 dark:bg-slate-950 dark:ring-white/10">
                    <img src={logo} alt={`${title} logo`} className="max-h-12 max-w-32 object-contain" />
                  </div>
                  <div>
                    <p className="text-xl font-black text-slate-950 dark:text-white">{title}</p>
                    <p className="mt-2 text-sm font-medium text-slate-600 dark:text-slate-300">{text}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid gap-5 lg:grid-cols-3">
          <Card className="overflow-hidden rounded-[32px] border-0 bg-white shadow-sm dark:bg-slate-900 lg:col-span-2">
            <CardContent className="grid gap-0 p-0 md:grid-cols-[.9fr_1.1fr]">
              <div className="min-h-80 bg-cover bg-[58%_50%]" style={{ backgroundImage: `url(${heroBackground})` }} />
              <div className="p-6 sm:p-8">
                <p className="text-sm font-black uppercase tracking-[0.18em] text-emerald-600">Untuk reseller</p>
                <h2 className="mt-3 text-3xl font-black tracking-normal">Pantau saldo, transaksi, dan invoice dari dashboard yang rapi.</h2>
                <p className="mt-4 leading-7 text-muted-foreground">User bisa transaksi PPOB dan voucher makanan, admin bisa cek laporan, manage produk, approve seller, dan refund transaksi gagal dengan alur yang jelas.</p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {["Voucher unik", "Invoice otomatis", "Mutasi saldo", "Approval seller"].map((item) => (
                    <div key={item} className="rounded-2xl border bg-slate-50 p-4 text-sm font-black dark:bg-slate-950">{item}</div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="overflow-hidden rounded-[32px] border-0 bg-cover bg-[52%_50%] shadow-sm" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80)" }}>
            <CardContent className="relative min-h-80 p-6">
              <div className="absolute inset-0 bg-slate-950/72" />
              <div className="relative flex h-full min-h-68 flex-col justify-end text-white">
                <p className="text-4xl font-black tracking-normal">24/7</p>
                <p className="mt-2 text-xl font-black leading-snug">Transaksi PPOB dan voucher selalu aktif</p>
                <p className="mt-2 text-sm font-semibold leading-6 text-white/90">Pesanan tercatat otomatis, invoice tersimpan rapi, dan kode voucher langsung masuk ke riwayat transaksi.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section id="keunggulan" className="mx-auto max-w-7xl px-4 py-12">
        <div className="rounded-[32px] bg-white p-5 shadow-sm dark:bg-slate-900 sm:p-8">
          <SectionHeader title="Kenapa pakai yukbayarbilling.com?" />
          <div className="mt-6 grid gap-4 md:grid-cols-4">
            {[
              ["Transaksi cepat", "Produk PPOB dan voucher diproses dengan alur yang jelas."],
              ["Saldo tercatat", "Mutasi saldo, refund, dan pembayaran tersimpan rapi."],
              ["Invoice otomatis", "Invoice langsung muncul setelah pembayaran sukses."],
              ["Admin lengkap", "Kelola user, seller, produk, transaksi, dan laporan."]
            ].map(([title, text]) => (
              <div key={title} className="rounded-3xl bg-slate-50 p-5 dark:bg-slate-950">
                <CheckCircle2 className="mb-4 h-6 w-6 text-emerald-500" />
                <p className="font-black">{title}</p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="mt-8 border-t bg-white py-8 dark:bg-slate-950">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 sm:flex-row sm:items-center sm:justify-between">
          <BrandLogo />
          <div className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
            Transaksi aman, invoice rapi, dan voucher mudah dipantau.
          </div>
        </div>
      </footer>
    </main>
  );
}

function TopNav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b bg-white/95 backdrop-blur dark:bg-slate-950/95">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-2 px-4">
        <Link href="/" className="min-w-0">
          <BrandLogo className="max-w-[210px]" />
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-bold text-slate-600 dark:text-slate-300 md:flex">
          <a href="#layanan">Layanan</a>
          <a href="#keunggulan">Keunggulan</a>
          <Link href="/dashboard/transactions">Pesanan</Link>
        </nav>
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <div className="hidden sm:block">
            <ThemeToggle />
          </div>
          <Button asChild variant="outline" size="sm" className="rounded-full px-3">
            <Link href="/login">Masuk</Link>
          </Button>
          <Button asChild size="sm" className="rounded-full bg-emerald-500 px-3">
            <Link href="/register">Daftar</Link>
          </Button>
          <Button asChild size="sm" variant="outline" className="rounded-full border-emerald-400/30 px-3 text-emerald-600 hover:bg-emerald-50 dark:text-emerald-300">
            <Link href="/register/seller"><span className="hidden min-[430px]:inline">Daftar </span>Reseller</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}

function Field({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-2xl border bg-white p-4 dark:bg-slate-950">
      <div className="mb-2 flex items-center gap-2 text-xs font-black uppercase tracking-[0.12em] text-slate-400">
        {icon}
        {label}
      </div>
      <p className="truncate text-base font-black">{value}</p>
    </div>
  );
}

function SectionHeader({ title, action }: { title: string; action?: string }) {
  return (
    <div className="flex items-end justify-between gap-4">
      <h2 className="text-2xl font-black tracking-normal sm:text-3xl">{title}</h2>
      {action && (
        <Link href="/login" className="hidden items-center gap-1 text-sm font-black text-emerald-600 sm:flex">
          {action} <ArrowRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}

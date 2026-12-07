import { Component, signal, computed, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IconComponent } from './icon.component';
import { PROPERTIES, Property, TYPES, AREAS } from './data';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, IconComponent],
  template: `
<div class="min-h-screen bg-bone-50 text-coal-950 dark:bg-coal-950 dark:text-bone-100">

  <!-- top strip -->
  <div class="bg-coal-950 text-bone-100 dark:bg-black">
    <div class="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-4 py-2 text-2xs md:px-6">
      <p class="flex items-center gap-2"><app-icon name="pin" [size]="12"/> القاهرة · الشيخ زايد · العاصمة الإدارية</p>
      <div class="flex items-center gap-4">
        <span class="hidden sm:inline font-mono tracking-widest">SAT–THU 10:00–19:00</span>
        <a href="tel:+201234567890" class="flex items-center gap-1.5 hover:text-acid-400" dir="ltr"><app-icon name="phone" [size]="12"/> 0100 000 0000</a>
      </div>
    </div>
  </div>

  <!-- header -->
  <header class="sticky top-0 z-40 border-b border-coal-950/10 bg-bone-50/95 backdrop-blur dark:border-white/10 dark:bg-coal-950/95">
    <div class="mx-auto flex max-w-[1240px] items-center gap-4 px-4 py-3 md:px-6">
      <a href="#top" class="flex shrink-0 items-center gap-2.5">
        <span class="grid h-9 w-9 place-items-center bg-acid-400 text-coal-950">
          <app-icon name="building" [size]="20" [weight]="1.8"/>
        </span>
        <span class="leading-tight">
          <span class="block text-lg font-semibold tracking-tight">مساحة</span>
          <span class="label block text-coal-950/50 dark:text-bone-100/50">REAL ESTATE · EGYPT</span>
        </span>
      </a>
      <nav class="mr-auto hidden items-center gap-6 text-sm md:flex">
        <a href="#listings" class="hover:text-acid-600 dark:hover:text-acid-400">العقارات</a>
        <a href="#areas" class="hover:text-acid-600 dark:hover:text-acid-400">المناطق</a>
        <a href="#why" class="hover:text-acid-600 dark:hover:text-acid-400">ليه مساحة</a>
        <button type="button" (click)="toggleFavs()" class="flex items-center gap-1.5 hover:text-acid-600 dark:hover:text-acid-400">
          <app-icon [name]="onlyFavs() ? 'heart-fill' : 'heart'" [size]="16"/>
          المفضلة
          @if (favs().length) { <span class="bg-coal-950 px-1.5 py-0.5 font-mono text-2xs text-bone-50 dark:bg-acid-400 dark:text-coal-950">{{ favs().length }}</span> }
        </button>
      </nav>
      <div class="flex items-center gap-2">
        <button type="button" (click)="toggleTheme()" [attr.aria-label]="theme() === 'dark' ? 'الوضع النهاري' : 'الوضع الليلي'"
          class="grid h-9 w-9 place-items-center border border-coal-950/15 hover:bg-coal-950/5 dark:border-white/15 dark:hover:bg-white/10">
          <app-icon [name]="theme() === 'dark' ? 'sun' : 'moon'" [size]="16"/>
        </button>
        <button type="button" (click)="showAdd.set(true)"
          class="flex shrink-0 items-center gap-1.5 whitespace-nowrap bg-coal-950 px-3 py-2 text-xs font-semibold text-bone-50 hover:bg-coal-800 dark:bg-acid-400 dark:text-coal-950 dark:hover:bg-acid-300">
          <app-icon name="plus" [size]="14"/> أضف عقارك
        </button>
      </div>
    </div>
  </header>

  <!-- hero -->
  <section id="top" class="border-b border-coal-950/10 dark:border-white/10">
    <div class="mx-auto grid max-w-[1240px] gap-10 px-4 py-12 md:grid-cols-[1.05fr_0.95fr] md:gap-8 md:px-6 md:py-16">
      <div class="fade-up">
        <p class="label mb-4 flex items-center gap-2 text-coal-950/60 dark:text-bone-100/60">
          <span class="h-1.5 w-1.5 bg-acid-500"></span> ١٢٤٠ وحدة معروضة النهارده
        </p>
        <h1 class="text-4xl font-semibold leading-[1.15] tracking-tight md:text-5xl">
          اعرف السعر الحقيقي<br>
          <span class="relative inline-block">
            <span class="relative z-10">للمتر قبل ما تعاين</span>
            <span class="absolute inset-x-0 bottom-1 z-0 h-3 bg-acid-400/70 dark:bg-acid-400/50"></span>
          </span>
        </h1>
        <p class="mt-5 max-w-lg text-base text-coal-950/70 dark:text-bone-100/70">
          مساحة بتعرض شقق وفيلات وشاليهات ومكاتب بأسعار المتر الحقيقية في كل منطقة، مع مستشار عقاري واحد مسؤول عن كل وحدة من أول معاينة لحد العقد.
        </p>

        <!-- search -->
        <div class="mt-8 border border-coal-950/15 bg-white dark:border-white/15 dark:bg-coal-900">
          <div class="flex border-b border-coal-950/10 dark:border-white/10">
            @for (p of purposes; track p) {
              <button type="button" (click)="setPurpose(p)"
                class="flex-1 px-4 py-3 text-xs font-semibold transition-colors"
                [class]="purpose() === p ? 'bg-coal-950 text-bone-50 dark:bg-acid-400 dark:text-coal-950' : 'hover:bg-coal-950/5 dark:hover:bg-white/5'">{{ p === 'الكل' ? 'الكل' : p }}</button>
            }
          </div>
          <div class="grid gap-px bg-coal-950/10 p-px sm:grid-cols-2 dark:bg-white/10">
            <label class="block bg-white p-3 dark:bg-coal-900">
              <span class="label block text-coal-950/50 dark:text-bone-100/50">النوع</span>
              <select [ngModel]="typeFilter()" (ngModelChange)="typeFilter.set($event)"
                class="mt-1 w-full bg-transparent text-sm font-medium outline-none">
                <option value="الكل">كل الأنواع</option>
                @for (t of types; track t) { <option [value]="t">{{ t }}</option> }
              </select>
            </label>
            <label class="block bg-white p-3 dark:bg-coal-900">
              <span class="label block text-coal-950/50 dark:text-bone-100/50">المنطقة</span>
              <select [ngModel]="areaFilter()" (ngModelChange)="areaFilter.set($event)"
                class="mt-1 w-full bg-transparent text-sm font-medium outline-none">
                <option value="الكل">كل المناطق</option>
                @for (a of areas; track a) { <option [value]="a">{{ a }}</option> }
              </select>
            </label>
            <label class="block bg-white p-3 dark:bg-coal-900">
              <span class="label block text-coal-950/50 dark:text-bone-100/50">الميزانية</span>
              <select [ngModel]="budget()" (ngModelChange)="budget.set(+$event)"
                class="mt-1 w-full bg-transparent text-sm font-medium outline-none">
                @for (b of budgets(); track b.label; let i = $index) { <option [value]="i">{{ b.label }}</option> }
              </select>
            </label>
            <div class="flex items-end gap-2 bg-white p-3 dark:bg-coal-900 sm:col-span-2">
              <button type="button" (click)="scrollToListings()"
                class="flex w-full items-center justify-center gap-2 bg-acid-400 px-4 py-2.5 text-sm font-bold text-coal-950 hover:bg-acid-500">
                <app-icon name="search" [size]="16" [weight]="2"/> ابحث
              </button>
            </div>
          </div>
        </div>
        <div class="mt-4 flex flex-wrap items-center gap-2 text-2xs text-coal-950/60 dark:text-bone-100/60">
          <span class="label">بحث سريع:</span>
          @for (a of quickAreas; track a) {
            <button type="button" (click)="quick(a)" class="border border-coal-950/15 px-2 py-1 hover:border-coal-950 hover:bg-coal-950 hover:text-bone-50 dark:border-white/15 dark:hover:border-acid-400 dark:hover:bg-acid-400 dark:hover:text-coal-950">{{ a }}</button>
          }
        </div>
      </div>

      <!-- collage -->
      <div class="relative hidden md:block">
        <div class="grid grid-cols-2 gap-3">
          <img src="img/p1.png" alt="شقة بفيو حدائق" class="col-span-2 h-56 w-full object-cover"/>
          <img src="img/p2.png" alt="فيلا بحمام سباحة" class="h-40 w-full object-cover"/>
          <img src="img/p8.png" alt="شاليه بفيو بحر" class="h-40 w-full object-cover"/>
        </div>
        <div class="absolute -bottom-5 right-4 border border-coal-950/15 bg-bone-50 px-4 py-3 shadow-sm dark:border-white/15 dark:bg-coal-900">
          <p class="label text-coal-950/50 dark:text-bone-100/50">متوسط سعر المتر · التجمع</p>
          <p class="mt-1 font-mono text-xl font-semibold">٣٢٬٤٠٠ <span class="text-xs font-normal">ج.م/م²</span></p>
        </div>
      </div>
    </div>
  </section>

  <!-- stats -->
  <section class="border-b border-coal-950/10 dark:border-white/10">
    <div class="mx-auto grid max-w-[1240px] grid-cols-2 divide-coal-950/10 px-4 md:grid-cols-4 md:divide-x md:divide-x-reverse md:px-6 dark:divide-white/10">
      @for (s of stats; track s.k) {
        <div class="py-6 md:px-6">
          <p class="font-mono text-2xl font-semibold md:text-3xl">{{ s.v }}</p>
          <p class="mt-1 text-xs text-coal-950/60 dark:text-bone-100/60">{{ s.k }}</p>
        </div>
      }
    </div>
  </section>

  <!-- listings -->
  <section id="listings" class="mx-auto max-w-[1240px] px-4 py-12 md:px-6 md:py-16">
    <div class="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p class="label mb-2 text-coal-950/50 dark:text-bone-100/50">{{ onlyFavs() ? 'المفضلة' : 'العقارات المتاحة' }}</p>
        <h2 class="text-3xl font-semibold tracking-tight md:text-4xl">
          {{ results().length }} <span class="text-lg font-normal text-coal-950/60 dark:text-bone-100/60">وحدة مطابقة لبحثك</span>
        </h2>
      </div>
      <div class="flex items-center gap-2">
        <label class="label flex items-center gap-2 text-coal-950/50 dark:text-bone-100/50">
          <app-icon name="sliders" [size]="14"/> ترتيب
          <select [ngModel]="sort()" (ngModelChange)="sort.set($event)" class="border border-coal-950/15 bg-transparent px-2 py-1.5 text-xs font-medium text-coal-950 outline-none dark:border-white/15 dark:text-bone-100">
            <option value="new">الأحدث</option>
            <option value="low">الأرخص</option>
            <option value="high">الأغلى</option>
          </select>
        </label>
      </div>
    </div>

    <!-- chips -->
    <div class="no-scrollbar mt-6 flex items-center gap-2 overflow-x-auto pb-1">
      <button type="button" (click)="typeFilter.set('الكل')"
        class="chip shrink-0"
        [class]="typeFilter() === 'الكل' ? 'border-coal-950 bg-coal-950 text-bone-50 dark:border-acid-400 dark:bg-acid-400 dark:text-coal-950' : 'border-coal-950/15 hover:border-coal-950 dark:border-white/15 dark:hover:border-acid-400'">الكل</button>
      @for (t of types; track t) {
        <button type="button" (click)="typeFilter.set(t)" class="chip shrink-0"
          [class]="typeFilter() === t ? 'border-coal-950 bg-coal-950 text-bone-50 dark:border-acid-400 dark:bg-acid-400 dark:text-coal-950' : 'border-coal-950/15 hover:border-coal-950 dark:border-white/15 dark:hover:border-acid-400'">{{ t }}</button>
      }
      <span class="mx-1 h-5 w-px bg-coal-950/10 dark:bg-white/10"></span>
      @for (b of [1,2,3,4]; track b) {
        <button type="button" (click)="beds.set(beds() === b ? 0 : b)" class="chip shrink-0"
          [class]="beds() === b ? 'border-coal-950 bg-coal-950 text-bone-50 dark:border-acid-400 dark:bg-acid-400 dark:text-coal-950' : 'border-coal-950/15 hover:border-coal-950 dark:border-white/15 dark:hover:border-acid-400'">{{ b }}+ غرف</button>
      }
      @if (dirty()) {
        <button type="button" (click)="reset()" class="chip shrink-0 border-transparent text-coal-950/60 underline dark:text-bone-100/60">مسح الفلاتر</button>
      }
    </div>

    @if (results().length) {
      <div class="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        @for (p of results(); track p.id) {
          <article class="group flex flex-col border border-coal-950/10 bg-white transition-shadow hover:shadow-[0_18px_40px_-30px_rgba(0,0,0,0.6)] dark:border-white/10 dark:bg-coal-900">
            <div class="relative overflow-hidden">
              <img [src]="p.img" [alt]="p.title" class="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"/>
              <div class="absolute right-3 top-3 flex gap-1.5">
                <span class="bg-coal-950/85 px-2 py-1 font-mono text-2xs uppercase tracking-widest text-bone-50 backdrop-blur">{{ p.purpose }}</span>
                @if (p.isNew) { <span class="bg-acid-400 px-2 py-1 font-mono text-2xs uppercase tracking-widest text-coal-950">جديد</span> }
                @if (p.own) { <span class="bg-white px-2 py-1 font-mono text-2xs uppercase tracking-widest text-coal-950">إعلانك</span> }
              </div>
              <button type="button" (click)="toggleFav(p.id)" class="absolute left-3 top-3 grid h-8 w-8 place-items-center bg-white/90 text-coal-950 backdrop-blur hover:bg-acid-400">
                <app-icon [name]="favs().includes(p.id) ? 'heart-fill' : 'heart'" [size]="15"/>
              </button>
            </div>
            <div class="flex flex-1 flex-col p-4">
              <div class="flex items-baseline justify-between gap-2">
                <p class="font-mono text-lg font-semibold">{{ money(p) }}</p>
                <span class="label text-coal-950/40 dark:text-bone-100/40">{{ p.id }}</span>
              </div>
              <h3 class="mt-1 text-base font-semibold leading-snug">{{ p.title }}</h3>
              <p class="mt-1 flex items-center gap-1 text-xs text-coal-950/60 dark:text-bone-100/60">
                <app-icon name="pin" [size]="13"/> {{ p.city }} · {{ p.area }}
              </p>
              <div class="mt-3 flex items-center gap-4 border-t border-coal-950/10 pt-3 text-xs text-coal-950/70 dark:border-white/10 dark:text-bone-100/70">
                @if (p.beds) { <span class="flex items-center gap-1"><app-icon name="bed" [size]="14"/>{{ p.beds }} غرف</span> }
                <span class="flex items-center gap-1"><app-icon name="bath" [size]="14"/>{{ p.baths }} حمام</span>
                <span class="flex items-center gap-1"><app-icon name="area" [size]="14"/>{{ p.size }} م²</span>
              </div>
              <button type="button" (click)="open(p)" class="mt-4 flex items-center justify-between border border-coal-950/15 px-3 py-2 text-xs font-semibold transition-colors hover:bg-coal-950 hover:text-bone-50 dark:border-white/15 dark:hover:bg-acid-400 dark:hover:text-coal-950">
                تفاصيل الوحدة <app-icon name="arrow" [size]="14"/>
              </button>
            </div>
          </article>
        }
      </div>
    } @else {
      <div class="mt-6 border border-dashed border-coal-950/20 px-6 py-16 text-center dark:border-white/20">
        <p class="font-semibold">مفيش وحدات مطابقة للفلاتر دي</p>
        <p class="mt-1 text-sm text-coal-950/60 dark:text-bone-100/60">جرّب توسّع الميزانية أو تغيّر المنطقة.</p>
        <button type="button" (click)="reset()" class="mt-5 bg-coal-950 px-4 py-2 text-xs font-semibold text-bone-50 dark:bg-acid-400 dark:text-coal-950">مسح الفلاتر</button>
      </div>
    }
  </section>

  <!-- areas -->
  <section id="areas" class="border-y border-coal-950/10 bg-white dark:border-white/10 dark:bg-coal-900">
    <div class="mx-auto max-w-[1240px] px-4 py-12 md:px-6 md:py-16">
      <p class="label mb-2 text-coal-950/50 dark:text-bone-100/50">المناطق</p>
      <h2 class="text-3xl font-semibold tracking-tight md:text-4xl">بنشتغل في ٨ مناطق بس</h2>
      <p class="mt-2 max-w-xl text-sm text-coal-950/60 dark:text-bone-100/60">مش بنعرض أي حاجة. كل وحدة بنزورها ونتأكد من السعر والمستندات قبل ما تتنشر.</p>
      <div class="mt-8 grid gap-px bg-coal-950/10 sm:grid-cols-2 lg:grid-cols-4 dark:bg-white/10">
        @for (a of areaCards; track a.name) {
          <button type="button" (click)="quick(a.name)" class="group bg-bone-50 p-5 text-right hover:bg-acid-400 dark:bg-coal-950 dark:hover:bg-acid-400 dark:hover:text-coal-950">
            <div class="flex items-start justify-between">
              <p class="text-base font-semibold">{{ a.name }}</p>
              <app-icon name="arrow" [size]="16" class="opacity-0 transition-opacity group-hover:opacity-100"/>
            </div>
            <p class="mt-1 font-mono text-2xs uppercase tracking-widest opacity-50">{{ a.count }} وحدة</p>
            <p class="mt-3 font-mono text-sm">{{ a.meter }} ج.م/م²</p>
          </button>
        }
      </div>
    </div>
  </section>

  <!-- why -->
  <section id="why" class="mx-auto max-w-[1240px] px-4 py-12 md:px-6 md:py-16">
    <div class="grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
      <div>
        <p class="label mb-2 text-coal-950/50 dark:text-bone-100/50">ليه مساحة</p>
        <h2 class="text-3xl font-semibold tracking-tight md:text-4xl">السوق مليان إعلانات.<br>إحنا بنبيع معلومات.</h2>
        <p class="mt-4 text-sm text-coal-950/70 dark:text-bone-100/70">كل وحدة على مساحة ليها ملف: سعر المتر، تاريخ البناء، حالة الصيانة، وسبب البيع. المستشار اللي بيعرضها هو نفسه اللي بيقفل معاك.</p>
        <button type="button" (click)="showAdd.set(true)" class="mt-6 flex items-center gap-2 bg-coal-950 px-4 py-2.5 text-xs font-semibold text-bone-50 dark:bg-acid-400 dark:text-coal-950">
          اعرض وحدتك على مساحة <app-icon name="arrow" [size]="14"/>
        </button>
      </div>
      <div class="grid gap-px bg-coal-950/10 sm:grid-cols-2 dark:bg-white/10">
        @for (w of whyCards; track w.t) {
          <div class="bg-bone-50 p-5 dark:bg-coal-950">
            <app-icon [name]="w.i" [size]="22"/>
            <p class="mt-3 text-sm font-semibold">{{ w.t }}</p>
            <p class="mt-1 text-xs text-coal-950/60 dark:text-bone-100/60">{{ w.d }}</p>
          </div>
        }
      </div>
    </div>
  </section>

  <!-- testimonials -->
  <section class="border-t border-coal-950/10 dark:border-white/10">
    <div class="mx-auto grid max-w-[1240px] gap-px bg-coal-950/10 px-0 md:grid-cols-2 dark:bg-white/10">
      @for (t of quotes; track t.n) {
        <figure class="bg-bone-50 p-8 dark:bg-coal-950">
          <div class="flex gap-0.5 text-acid-600 dark:text-acid-400">
            @for (s of [1,2,3,4,5]; track s) { <app-icon name="star" [size]="14"/> }
          </div>
          <blockquote class="mt-3 text-base leading-relaxed">"{{ t.q }}"</blockquote>
          <figcaption class="mt-4 text-xs text-coal-950/60 dark:text-bone-100/60">{{ t.n }} — {{ t.r }}</figcaption>
        </figure>
      }
    </div>
  </section>

  <!-- cta -->
  <section class="bg-coal-950 text-bone-100">
    <div class="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-6 px-4 py-12 md:flex-row md:items-center md:px-6">
      <div>
        <h2 class="text-2xl font-semibold tracking-tight md:text-3xl">عندك وحدة وعايز تبيعها بسعر السوق؟</h2>
        <p class="mt-2 text-sm text-bone-100/70">تقييم مجاني في ٤٨ ساعة، وإعلان احترافي بصور ومقاسات وملف كامل.</p>
      </div>
      <div class="flex gap-2">
        <button type="button" (click)="showAdd.set(true)" class="bg-acid-400 px-4 py-2.5 text-xs font-bold text-coal-950 hover:bg-acid-300">أضف عقارك</button>
        <a href="tel:+201234567890" class="border border-white/25 px-4 py-2.5 text-xs font-semibold hover:bg-white/10">كلّم مستشار</a>
      </div>
    </div>
  </section>

  <footer class="bg-black text-bone-100/70">
    <div class="mx-auto grid max-w-[1240px] gap-8 px-4 py-10 md:grid-cols-4 md:px-6">
      <div>
        <p class="text-base font-semibold text-bone-100">مساحة</p>
        <p class="label mt-1">REAL ESTATE · EGYPT</p>
        <p class="mt-3 text-xs leading-relaxed">شقق وفيلات وشاليهات ومكاتب للبيع والإيجار، بمعلومات متحقق منها.</p>
      </div>
      <div class="text-xs">
        <p class="mb-2 font-semibold text-bone-100">المناطق</p>
        @for (a of areas.slice(0,4); track a) { <p class="mb-1">{{ a }}</p> }
      </div>
      <div class="text-xs">
        <p class="mb-2 font-semibold text-bone-100">روابط</p>
        <p class="mb-1">العقارات</p>
        <p class="mb-1">أضف عقارك</p>
        <p class="mb-1">سياسة الخصوصية</p>
      </div>
      <div class="text-xs">
        <p class="mb-2 font-semibold text-bone-100">تواصل</p>
        <p class="mb-1" dir="ltr">+20 100 000 0000</p>
        <p class="mb-1">hello&#64;masaha.eg</p>
        <p>القاهرة الجديدة · مصر</p>
      </div>
    </div>
    <div class="border-t border-white/10 px-4 py-4 text-center text-2xs md:px-6">© ٢٠٢٦ مساحة · موقع تجريبي (Demo)</div>
  </footer>

  <!-- detail -->
  @if (selected(); as s) {
    <div class="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/60 p-0 backdrop-blur-sm md:p-6" (click)="closeDetail($event)">
      <div class="w-full max-w-4xl bg-bone-50 dark:bg-coal-950" (click)="$event.stopPropagation()">
        <div class="flex items-center justify-between border-b border-coal-950/10 px-5 py-3 dark:border-white/10">
          <p class="label">{{ s.id }} · {{ s.purpose }}</p>
          <button type="button" (click)="selected.set(null)" class="grid h-8 w-8 place-items-center border border-coal-950/15 hover:bg-coal-950 hover:text-bone-50 dark:border-white/15"><app-icon name="close" [size]="16"/></button>
        </div>
        <div class="grid gap-1 md:grid-cols-[1.4fr_1fr]">
          <img [src]="s.gallery[activeImg()] || s.img" [alt]="s.title" class="h-64 w-full object-cover md:h-80"/>
          <div class="grid grid-cols-3 gap-1 md:grid-cols-1">
            @for (g of s.gallery.slice(0,3); track g; let i = $index) {
              <img [src]="g" [alt]="s.title" (click)="activeImg.set(i)" class="h-20 w-full cursor-pointer object-cover md:h-[6.55rem]" [class]="activeImg() === i ? 'ring-2 ring-acid-400' : 'opacity-80'"/>
            }
          </div>
        </div>
        <div class="grid gap-6 p-5 md:grid-cols-[1.4fr_1fr] md:p-6">
          <div>
            <div class="flex flex-wrap items-baseline justify-between gap-2">
              <p class="font-mono text-2xl font-semibold">{{ money(s) }}</p>
              <p class="label text-coal-950/50 dark:text-bone-100/50">{{ s.delivery }}</p>
            </div>
            <h3 class="mt-2 text-xl font-semibold">{{ s.title }}</h3>
            <p class="mt-1 flex items-center gap-1 text-sm text-coal-950/60 dark:text-bone-100/60"><app-icon name="pin" [size]="14"/> {{ s.city }} · {{ s.area }}</p>
            <div class="mt-4 grid grid-cols-3 gap-px bg-coal-950/10 dark:bg-white/10">
              @for (sp of specs(s); track sp.k) {
                <div class="bg-bone-50 p-3 dark:bg-coal-950">
                  <p class="label text-coal-950/50 dark:text-bone-100/50">{{ sp.k }}</p>
                  <p class="mt-1 font-mono text-sm">{{ sp.v }}</p>
                </div>
              }
            </div>
            <p class="mt-4 text-sm leading-relaxed text-coal-950/75 dark:text-bone-100/75">{{ s.desc }}</p>
            <div class="mt-4 flex flex-wrap gap-2">
              @for (f of s.features; track f) {
                <span class="flex items-center gap-1 border border-coal-950/15 px-2 py-1 text-2xs dark:border-white/15"><app-icon name="check" [size]="12"/> {{ f }}</span>
              }
            </div>
          </div>
          <aside class="border border-coal-950/10 p-4 dark:border-white/10">
            <div class="flex items-center gap-3">
              <span class="grid h-11 w-11 place-items-center bg-coal-950 text-sm font-semibold text-bone-50 dark:bg-acid-400 dark:text-coal-950">كش</span>
              <div>
                <p class="text-sm font-semibold">{{ s.agent.name }}</p>
                <p class="text-2xs text-coal-950/60 dark:text-bone-100/60">{{ s.agent.role }}</p>
              </div>
            </div>
            <div class="mt-4 grid grid-cols-2 gap-2">
              <a [href]="'tel:+' + s.agent.phone" class="flex items-center justify-center gap-1.5 bg-coal-950 px-3 py-2 text-xs font-semibold text-bone-50 dark:bg-acid-400 dark:text-coal-950"><app-icon name="phone" [size]="13"/> اتصل</a>
              <a [href]="waLink(s)" target="_blank" rel="noopener" class="flex items-center justify-center gap-1.5 border border-coal-950/20 px-3 py-2 text-xs font-semibold dark:border-white/20"><app-icon name="whatsapp" [size]="13"/> واتساب</a>
            </div>

            <div class="mt-5 border-t border-coal-950/10 pt-4 dark:border-white/10">
              <p class="label mb-2 text-coal-950/50 dark:text-bone-100/50">احجز معاينة</p>
              @if (booked()) {
                <p class="flex items-center gap-2 bg-acid-400/20 px-3 py-2 text-xs font-medium"><app-icon name="check" [size]="14"/> تم حجز معاينة {{ booked() }}</p>
              } @else {
                <input type="date" [(ngModel)]="viewDate" class="w-full border border-coal-950/15 bg-transparent px-2 py-2 text-xs outline-none dark:border-white/15"/>
                <select [(ngModel)]="viewSlot" class="mt-2 w-full border border-coal-950/15 bg-transparent px-2 py-2 text-xs outline-none dark:border-white/15">
                  @for (t of slots; track t) { <option [value]="t">{{ t }}</option> }
                </select>
                <button type="button" (click)="book(s)" class="mt-2 w-full bg-acid-400 px-3 py-2 text-xs font-bold text-coal-950 hover:bg-acid-500">تأكيد المعاينة</button>
                @if (bookError()) { <p class="mt-2 text-2xs text-red-600">{{ bookError() }}</p> }
              }
              <p class="mt-3 text-2xs leading-relaxed text-coal-950/50 dark:text-bone-100/50">المعاينة مجانية وبدون أي التزام. بنأكد الموعد على واتساب خلال ساعة.</p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  }

  <!-- add listing -->
  @if (showAdd()) {
    <div class="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/60 p-0 backdrop-blur-sm md:p-6">
      <div class="w-full max-w-2xl bg-bone-50 dark:bg-coal-950">
        <div class="flex items-center justify-between border-b border-coal-950/10 px-5 py-3 dark:border-white/10">
          <p class="text-sm font-semibold">أضف عقارك على مساحة</p>
          <button type="button" (click)="closeAdd()" class="grid h-8 w-8 place-items-center border border-coal-950/15 hover:bg-coal-950 hover:text-bone-50 dark:border-white/15"><app-icon name="close" [size]="16"/></button>
        </div>

        @if (addedId()) {
          <div class="p-6 text-center">
            <span class="mx-auto grid h-12 w-12 place-items-center bg-acid-400 text-coal-950"><app-icon name="check" [size]="22" [weight]="2.4"/></span>
            <p class="mt-4 text-lg font-semibold">تم استلام إعلانك</p>
            <p class="mt-1 text-sm text-coal-950/60 dark:text-bone-100/60">رقم الإعلان <span class="font-mono font-semibold text-coal-950 dark:text-bone-100">{{ addedId() }}</span> — ظهر دلوقتي في نتائج البحث بعلامة "إعلانك".</p>
            <p class="mt-3 text-xs text-coal-950/50 dark:text-bone-100/50">مستشار من مساحة هيتواصل معاك في ٢٤ ساعة لتأكيد البيانات وتصوير الوحدة.</p>
            <div class="mt-5 flex justify-center gap-2">
              <button type="button" (click)="closeAdd()" class="bg-coal-950 px-4 py-2 text-xs font-semibold text-bone-50 dark:bg-acid-400 dark:text-coal-950">تمام</button>
              <button type="button" (click)="addAnother()" class="border border-coal-950/20 px-4 py-2 text-xs font-semibold dark:border-white/20">أضف وحدة تانية</button>
            </div>
          </div>
        } @else {
          <div class="grid gap-3 p-5 sm:grid-cols-2">
            <label class="sm:col-span-2">
              <span class="label block text-coal-950/50 dark:text-bone-100/50">عنوان الإعلان</span>
              <input [(ngModel)]="form.title" placeholder="شقة ٣ غرف بفيو حدائق" class="mt-1 w-full border border-coal-950/15 bg-transparent px-3 py-2 text-sm outline-none focus:border-coal-950 dark:border-white/15 dark:focus:border-acid-400"/>
            </label>
            <label>
              <span class="label block text-coal-950/50 dark:text-bone-100/50">الغرض</span>
              <select [(ngModel)]="form.purpose" class="mt-1 w-full border border-coal-950/15 bg-transparent px-3 py-2 text-sm outline-none dark:border-white/15">
                <option value="بيع">بيع</option><option value="إيجار">إيجار</option>
              </select>
            </label>
            <label>
              <span class="label block text-coal-950/50 dark:text-bone-100/50">النوع</span>
              <select [(ngModel)]="form.type" class="mt-1 w-full border border-coal-950/15 bg-transparent px-3 py-2 text-sm outline-none dark:border-white/15">
                @for (t of types; track t) { <option [value]="t">{{ t }}</option> }
              </select>
            </label>
            <label>
              <span class="label block text-coal-950/50 dark:text-bone-100/50">المنطقة</span>
              <select [(ngModel)]="form.area" class="mt-1 w-full border border-coal-950/15 bg-transparent px-3 py-2 text-sm outline-none dark:border-white/15">
                @for (a of areas; track a) { <option [value]="a">{{ a }}</option> }
              </select>
            </label>
            <label>
              <span class="label block text-coal-950/50 dark:text-bone-100/50">السعر (ج.م)</span>
              <input type="number" [(ngModel)]="form.price" placeholder="4850000" class="mt-1 w-full border border-coal-950/15 bg-transparent px-3 py-2 text-sm outline-none dark:border-white/15"/>
            </label>
            <label>
              <span class="label block text-coal-950/50 dark:text-bone-100/50">المساحة (م²)</span>
              <input type="number" [(ngModel)]="form.size" class="mt-1 w-full border border-coal-950/15 bg-transparent px-3 py-2 text-sm outline-none dark:border-white/15"/>
            </label>
            <label>
              <span class="label block text-coal-950/50 dark:text-bone-100/50">غرف النوم</span>
              <input type="number" [(ngModel)]="form.beds" class="mt-1 w-full border border-coal-950/15 bg-transparent px-3 py-2 text-sm outline-none dark:border-white/15"/>
            </label>
            <label class="sm:col-span-2">
              <span class="label block text-coal-950/50 dark:text-bone-100/50">وصف الوحدة</span>
              <textarea [(ngModel)]="form.desc" rows="3" placeholder="التشطيب، الدور، الفيو، وأي حاجة مهمة" class="mt-1 w-full border border-coal-950/15 bg-transparent px-3 py-2 text-sm outline-none dark:border-white/15"></textarea>
            </label>
            @if (addError()) { <p class="sm:col-span-2 text-xs text-red-600">{{ addError() }}</p> }
            <div class="sm:col-span-2 flex items-center justify-between gap-3 pt-1">
              <p class="text-2xs text-coal-950/50 dark:text-bone-100/50">النشر مجاني للمالك المباشر.</p>
              <button type="button" (click)="submitAdd()" class="bg-coal-950 px-5 py-2.5 text-xs font-bold text-bone-50 dark:bg-acid-400 dark:text-coal-950">نشر الإعلان</button>
            </div>
          </div>
        }
      </div>
    </div>
  }

  @if (toast()) {
    <div class="fixed bottom-5 left-1/2 z-[60] -translate-x-1/2 bg-coal-950 px-4 py-2.5 text-xs font-medium text-bone-50 shadow-lg dark:bg-acid-400 dark:text-coal-950">{{ toast() }}</div>
  }
</div>
`
})
export class AppComponent implements OnInit {
  types = TYPES;
  areas = AREAS;
  purposes = ['الكل', 'بيع', 'إيجار'] as const;
  slots = ['صباحاً ١٠–١٢', 'ظهراً ١٢–٣', 'بعد الضهر ٤–٦', 'مساءً ٦–٨'];
  quickAreas = ['القاهرة الجديدة', 'الشيخ زايد', 'المعادي', 'العاصمة الإدارية'];
  stats = [
    { v: '١٢٤٠', k: 'وحدة معروضة' },
    { v: '٨', k: 'مناطق مغطاة' },
    { v: '١٢', k: 'سنة في السوق' },
    { v: '٤.٨', k: 'تقييم العملاء' }
  ];
  areaCards = [
    { name: 'القاهرة الجديدة', count: 412, meter: '32,400' },
    { name: 'الشيخ زايد', count: 286, meter: '29,800' },
    { name: 'العاصمة الإدارية', count: 198, meter: '24,100' },
    { name: 'المعادي', count: 143, meter: '38,600' },
    { name: 'الزمالك', count: 61, meter: '72,000' },
    { name: 'مدينة نصر', count: 74, meter: '26,900' },
    { name: 'العين السخنة', count: 52, meter: '19,400' },
    { name: 'أكتوبر', count: 114, meter: '22,300' }
  ];
  whyCards = [
    { i: 'shield', t: 'معلومات متحقق منها', d: 'بنزور الوحدة ونتأكد من المستندات وسعر المتر قبل النشر.' },
    { i: 'key', t: 'مستشار واحد مسؤول', d: 'نفس الشخص من أول اتصال لحد توقيع العقد، مش كول سنتر.' },
    { i: 'trend', t: 'سعر المتر بالسوق', d: 'تقييم حقيقي لمنطقتك مقارنة بآخر ٦ شهور من الصفقات.' },
    { i: 'doc', t: 'ملف كامل للوحدة', d: 'مقاسات، عمر المبنى، صيانة، وسبب البيع — قبل المعاينة.' }
  ];
  quotes = [
    { q: 'أول مرة ألاقي إعلان سعر المتر فيه صح. وفروا عليّ شهرين لف في التجمع.', n: 'منة ش.', r: 'اشترت شقة في التجمع الخامس' },
    { q: 'المستشار كان بيرد عليّا في نفس اليوم، والعقد خلص في أسبوعين. تجربة مختلفة عن أي سايت عقارات.', n: 'أحمد ع.', r: 'باع فيلا في الشيخ زايد' }
  ];

  props = signal<Property[]>(PROPERTIES);
  purpose = signal<string>('الكل');
  typeFilter = signal('الكل');
  areaFilter = signal('الكل');
  budget = signal(0);
  beds = signal(0);
  sort = signal('new');
  q = signal('');
  onlyFavs = signal(false);
  favs = signal<string[]>([]);
  selected = signal<Property | null>(null);
  activeImg = signal(0);
  showAdd = signal(false);
  addedId = signal('');
  addError = signal('');
  booked = signal('');
  bookError = signal('');
  theme = signal<'light' | 'dark'>('light');
  toast = signal('');

  viewDate = '';
  viewSlot = 'ظهراً ١٢–٣';
  form: any = { title: '', purpose: 'بيع', type: 'شقة', area: 'القاهرة الجديدة', price: null, size: 120, beds: 2, desc: '' };

  budgets = computed(() => this.purpose() === 'إيجار'
    ? [
        { label: 'أي ميزانية', min: 0, max: Infinity },
        { label: 'أقل من ٢٠ ألف', min: 0, max: 20000 },
        { label: '٢٠–٤٠ ألف', min: 20000, max: 40000 },
        { label: 'أكثر من ٤٠ ألف', min: 40000, max: Infinity }
      ]
    : [
        { label: 'أي ميزانية', min: 0, max: Infinity },
        { label: 'أقل من ٥ مليون', min: 0, max: 5000000 },
        { label: '٥–١٠ مليون', min: 5000000, max: 10000000 },
        { label: '١٠–٢٠ مليون', min: 10000000, max: 20000000 },
        { label: 'أكثر من ٢٠ مليون', min: 20000000, max: Infinity }
      ]);

  dirty = computed(() => this.purpose() !== 'الكل' || this.typeFilter() !== 'الكل' || this.areaFilter() !== 'الكل' || this.budget() !== 0 || this.beds() !== 0);

  results = computed(() => {
    const b = this.budgets()[this.budget()] || { min: 0, max: Infinity };
    let list = this.props().filter((p) => {
      if (this.purpose() !== 'الكل' && p.purpose !== this.purpose()) return false;
      if (this.typeFilter() !== 'الكل' && p.type !== this.typeFilter()) return false;
      if (this.areaFilter() !== 'الكل' && p.area !== this.areaFilter()) return false;
      if (p.price < b.min || p.price > b.max) return false;
      if (this.beds() && p.beds < this.beds()) return false;
      if (this.onlyFavs() && !this.favs().includes(p.id)) return false;
      const q = this.q().trim();
      if (q && !(p.title + ' ' + p.area + ' ' + p.city + ' ' + p.type).includes(q)) return false;
      return true;
    });
    if (this.sort() === 'low') list = [...list].sort((a, c) => a.price - c.price);
    else if (this.sort() === 'high') list = [...list].sort((a, c) => c.price - a.price);
    else list = [...list].sort((a, c) => (a.addedAt || 0) - (c.addedAt || 0));
    return list;
  });

  ngOnInit() {
    try {
      const t = localStorage.getItem('masaha-theme');
      if (t === 'dark' || (!t && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
        this.theme.set('dark');
      }
      const f = localStorage.getItem('masaha-favs');
      if (f) this.favs.set(JSON.parse(f));
      const own = localStorage.getItem('masaha-own');
      if (own) this.props.set([...JSON.parse(own), ...PROPERTIES]);
    } catch (e) {}
  }

  money(p: Property) {
    const n = p.price.toLocaleString('en-US');
    return p.purpose === 'إيجار' ? n + ' ج.م/شهر' : n + ' ج.م';
  }

  specs(p: Property) {
    const arr = [{ k: 'المساحة', v: p.size + ' م²' }];
    if (p.beds) arr.push({ k: 'غرف', v: String(p.beds) });
    arr.push({ k: 'حمام', v: String(p.baths) });
    arr.push({ k: 'سعر المتر', v: Math.round(p.price / p.size).toLocaleString('en-US') + ' ج.م' });
    return arr;
  }

  waLink(p: Property) {
    const msg = 'السلام عليكم، مهتم بالوحدة ' + p.id + ' — ' + p.title + ' (' + p.area + '). ممكن نعرف تفاصيل أكتر؟';
    return 'https://wa.me/' + p.agent.whatsapp + '?text=' + encodeURIComponent(msg);
  }

  setPurpose(p: string) {
    this.purpose.set(p);
    this.budget.set(0);
  }

  quick(area: string) {
    this.areaFilter.set(area);
    this.scrollToListings();
  }

  scrollToListings() {
    const el = document.getElementById('listings');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  reset() {
    this.purpose.set('الكل');
    this.typeFilter.set('الكل');
    this.areaFilter.set('الكل');
    this.budget.set(0);
    this.beds.set(0);
    this.onlyFavs.set(false);
  }

  toggleFavs() {
    this.onlyFavs.set(!this.onlyFavs());
    if (this.onlyFavs()) this.scrollToListings();
  }

  toggleFav(id: string) {
    const next = this.favs().includes(id) ? this.favs().filter((x) => x !== id) : [...this.favs(), id];
    this.favs.set(next);
    try { localStorage.setItem('masaha-favs', JSON.stringify(next)); } catch (e) {}
  }

  open(p: Property) {
    this.selected.set(p);
    this.activeImg.set(0);
    this.booked.set('');
    this.bookError.set('');
  }

  closeDetail(e: Event) {
    if (e.target === e.currentTarget) this.selected.set(null);
  }

  book(p: Property) {
    if (!this.viewDate) {
      this.bookError.set('اختار يوم المعاينة الأول.');
      return;
    }
    this.bookError.set('');
    const d = new Date(this.viewDate + 'T12:00:00');
    const nice = isNaN(d.getTime()) ? this.viewDate : d.toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long' });
    this.booked.set('يوم ' + nice + ' · ' + this.viewSlot);
    this.flash('تم حجز المعاينة — هنأكد على واتساب');
  }

  closeAdd() {
    this.showAdd.set(false);
    this.addedId.set('');
    this.addError.set('');
  }

  addAnother() {
    this.addedId.set('');
    this.form = { title: '', purpose: 'بيع', type: 'شقة', area: 'القاهرة الجديدة', price: null, size: 120, beds: 2, desc: '' };
  }

  submitAdd() {
    const f = this.form;
    if (!f.title || !f.price || !f.size) {
      this.addError.set('لازم تكتب العنوان والسعر والمساحة.');
      return;
    }
    const id = 'AR-' + Math.floor(2000 + Math.random() * 7000);
    const img = 'img/p' + (1 + Math.floor(Math.random() * 12)) + '.png';
    const p: Property = {
      id, title: f.title, area: f.area, city: 'من المالك', type: f.type, purpose: f.purpose,
      price: +f.price, beds: +f.beds || 0, baths: 2, size: +f.size, img,
      gallery: [img], desc: f.desc || 'وحدة معروضة من المالك مباشرة على مساحة.', features: ['من المالك مباشرة', 'معاينة مجانية'],
      delivery: 'متاحة للمعاينة', agent: { name: 'كريم الشاذلي', role: 'مستشار عقاري', phone: '201234567890', whatsapp: '201234567890' },
      own: true, addedAt: -1
    };
    const next = [p, ...this.props()];
    this.props.set(next);
    try {
      const own = next.filter((x) => x.own);
      localStorage.setItem('masaha-own', JSON.stringify(own));
    } catch (e) {}
    this.addError.set('');
    this.addedId.set(id);
    this.reset();
    this.flash('تم نشر إعلانك رقم ' + id);
  }

  toggleTheme() {
    const dark = !document.documentElement.classList.contains('dark');
    document.documentElement.classList.toggle('dark', dark);
    this.theme.set(dark ? 'dark' : 'light');
    try { localStorage.setItem('masaha-theme', dark ? 'dark' : 'light'); } catch (e) {}
  }

  flash(msg: string) {
    this.toast.set(msg);
    setTimeout(() => this.toast.set(''), 3200);
  }
}

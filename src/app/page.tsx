"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FeatureCardTwentyFour from '@/components/sections/feature/FeatureCardTwentyFour';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroBillboardTestimonial from '@/components/sections/hero/HeroBillboardTestimonial';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import { Award, Flame, Heart, Leaf, Truck } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="small"
        sizing="largeSmall"
        background="noise"
        cardStyle="gradient-mesh"
        primaryButtonStyle="flat"
        secondaryButtonStyle="solid"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Menu",
          id: "menu",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="فلافل ثمار"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardTestimonial
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      title="فلافل ثمار – أصالة الطعم الطبيعي"
      description="تجربة فريدة من المزرعة إلى مائدتك. فلافل طازجة محضرة بأجود المكونات الطبيعية."
      testimonials={[
        {
          name: "سارة أحمد",
          handle: "@sarah_foodie",
          testimonial: "أفضل فلافل تذوقتها في حياتي! طعم أصيل ومكونات طازجة جداً.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-hand-holding-plate-with-food_23-2148814494.jpg?_wi=1",
          imageAlt: "fresh gourmet falafel platter",
        },
        {
          name: "خالد محمد",
          handle: "@khalid_eats",
          testimonial: "خدمة ممتازة وتجربة طعام لا تُنسى. أنصح الجميع بتجربة طبق الثمار.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/tomato-mushroom-soups-with-bread-cracker-herbs_114579-1557.jpg?_wi=1",
          imageAlt: "fresh gourmet falafel platter",
        },
        {
          name: "ليلى حسن",
          handle: "@leila_gourmet",
          testimonial: "الجودة والثبات في الطعم هما سر نجاح فلافل ثمار. خياري الأول دائماً.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-baked-bread-hot-fresh-brown-wooden-desk_140725-25894.jpg?_wi=1",
          imageAlt: "fresh gourmet falafel platter",
        },
        {
          name: "عمر عبدالله",
          handle: "@omar_chef",
          testimonial: "أحب اهتمامهم بأدق التفاصيل، من المكونات إلى التقديم.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/farmer-supplying-bio-shop-with-veggies_482257-81599.jpg?_wi=1",
          imageAlt: "fresh gourmet falafel platter",
        },
        {
          name: "منى فهد",
          handle: "@mona_tastes",
          testimonial: "خدمة توصيل سريعة وطعام ساخن دائماً. شكراً فلافل ثمار!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/couple-enjoying-food-restaurant_23-2149269158.jpg?_wi=1",
          imageAlt: "fresh gourmet falafel platter",
        },
      ]}
      buttons={[
        {
          text: "اطلب الآن",
          href: "#menu",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/close-up-hand-holding-plate-with-food_23-2148814494.jpg?_wi=2"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/top-view-delicious-food-table-still-life_23-2150751960.jpg",
          alt: "Customer profile 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/side-view-stuffed-vegetables-with-meat-rice-clay-bowl_140725-12055.jpg",
          alt: "Customer profile 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/top-view-arab-food_23-2147794393.jpg",
          alt: "Customer profile 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/chicken-breast-sauteed-mixed-vegetables-oil-sauce_114579-2530.jpg",
          alt: "Customer profile 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/beautiful-girl-with-long-hair-sits-table-terrace-cafe-she-wears-white-dress-with-bare-shoulders-red-lipstick-she-is-speaking-phone-smiling-camera_197531-669.jpg",
          alt: "Customer profile 5",
        },
      ]}
      marqueeItems={[
        {
          type: "text-icon",
          text: "طبيعي 100%",
          icon: Leaf,
        },
        {
          type: "text-icon",
          text: "طازج يومياً",
          icon: Flame,
        },
        {
          type: "text-icon",
          text: "جودة فاخرة",
          icon: Award,
        },
        {
          type: "text-icon",
          text: "توصيل سريع",
          icon: Truck,
        },
        {
          type: "text-icon",
          text: "نكهة أصيلة",
          icon: Heart,
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={true}
      title="قصة فلافل ثمار"
      description="منذ بدايتنا، وضعنا نصب أعيننا تقديم أفضل ما تجود به الطبيعة. نعتمد على وصفات أصيلة ومكونات طازجة لنضمن لكم جودة لا تضاهى في كل لقمة."
      metrics={[
        {
          value: "100%",
          title: "مكونات طبيعية",
        },
        {
          value: "15+",
          title: "فرع لخدمتكم",
        },
        {
          value: "10k+",
          title: "عميل سعيد يومياً",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/tomato-mushroom-soups-with-bread-cracker-herbs_114579-1557.jpg?_wi=2"
      mediaAnimation="slide-up"
      metricsAnimation="blur-reveal"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyFour
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          id: "1",
          title: "مخبوزات طازجة",
          author: "مطبخ ثمار",
          description: "يتم تحضير الخبز يومياً في فروعنا لضمان القوام المثالي.",
          tags: [
            "طازج",
            "يومي",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-baked-bread-hot-fresh-brown-wooden-desk_140725-25894.jpg?_wi=2",
        },
        {
          id: "2",
          title: "مكونات مختارة",
          author: "من المزرعة",
          description: "نختار أجود أنواع الحمص والبقوليات من مزارع مختارة بعناية.",
          tags: [
            "طبيعي",
            "جودة",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/farmer-supplying-bio-shop-with-veggies_482257-81599.jpg?_wi=2",
        },
        {
          id: "3",
          title: "طلب سهل وسريع",
          author: "تجربة رقمية",
          description: "اطلب وجبتك المفضلة عبر تطبيقاتنا أو بزيارة فروعنا مباشرة.",
          tags: [
            "تقنية",
            "راحة",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/couple-enjoying-food-restaurant_23-2149269158.jpg?_wi=2",
        },
      ]}
      title="لماذا تختار ثمار؟"
      description="نحن نؤمن أن الطعام الجيد يبدأ من الجودة العالية، ونسعى دائمًا لنقدم لعملائنا ما يستحقونه."
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardFour
      animationType="scale-rotate"
      textboxLayout="default"
      gridVariant="two-columns-alternating-heights"
      useInvertedBackground={true}
      products={[
        {
          id: "1",
          name: "ساندوتش فلافل كلاسيك",
          price: "5.00 ر.س",
          variant: "الأكثر مبيعاً",
          imageSrc: "http://img.b2bpic.net/free-photo/bottom-view-stuffed-aubergine-rolls-white-plate-grey-free-space_140725-105290.jpg",
        },
        {
          id: "2",
          name: "صحن فلافل ثمار",
          price: "15.00 ر.س",
          variant: "حجم عائلي",
          imageSrc: "http://img.b2bpic.net/free-photo/view-hummus-plate-still-life_23-2149595650.jpg",
        },
        {
          id: "3",
          name: "سلطة فتوش طازجة",
          price: "8.00 ر.س",
          variant: "جانبي",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-dishes-with-noodles-soups_23-2148460203.jpg",
        },
        {
          id: "4",
          name: "فلافل محشوة",
          price: "7.00 ر.س",
          variant: "مميز",
          imageSrc: "http://img.b2bpic.net/free-photo/top-close-view-cooked-bell-peppers-lunch-inside-plate-dark-surface_140725-61751.jpg",
        },
        {
          id: "5",
          name: "مقبلات ومخللات",
          price: "3.00 ر.س",
          variant: "إضافات",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-green-leaf-dolma-with-seasonings-dark-surface_140725-75408.jpg",
        },
        {
          id: "6",
          name: "مشروب منعش",
          price: "4.00 ر.س",
          variant: "مشروب",
          imageSrc: "http://img.b2bpic.net/free-photo/ingredients-refreshing-lemonade_23-2148102549.jpg",
        },
      ]}
      title="قائمة الطعام"
      description="استكشف تشكيلتنا المتنوعة من الفلافل والأطباق الجانبية اللذيذة."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      metrics={[
        {
          id: "1",
          value: "100k",
          title: "ساندوتش مباع",
          description: "يتم تحضيرها بحب يومياً.",
          imageSrc: "http://img.b2bpic.net/free-photo/wide-shot-grass-soils-field-surrounded-by-trees_181624-5599.jpg",
        },
        {
          id: "2",
          value: "20",
          title: "سنة من التميز",
          description: "خبرة متوارثة في صنع الفلافل.",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-sour-green-plums-scattered-wooden-table-with-copy-space_141793-8950.jpg",
        },
        {
          id: "3",
          value: "500",
          title: "موظف محترف",
          description: "فريق عمل يهتم بخدمتك.",
          imageSrc: "http://img.b2bpic.net/free-photo/sunset-landscape-photo-moravian-tuscany-czech-republic_1161-829.jpg",
        },
      ]}
      title="إنجازاتنا"
      description="أرقام تعكس ثقتكم الغالية بنا وتطورنا المستمر."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFifteen
      useInvertedBackground={true}
      testimonial="لا يوجد مكان يقدم فلافل بطعم أصيل مثل فلافل ثمار. هي دائماً خياري المفضل للفطور."
      rating={5}
      author="أحمد السعيد"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/beautiful-girl-with-long-hair-sits-table-terrace-cafe-she-wears-white-dress-with-bare-shoulders-red-lipstick-she-is-speaking-phone-smiling-camera_197531-669.jpg",
          alt: "Customer 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiling-woman-red-hat-talking-with-man_171337-16410.jpg",
          alt: "Customer 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/high-angle-friends-with-delicious-cocktails_23-2150244937.jpg",
          alt: "Customer 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/vertical-photo-beautiful-lady-sitting-restaurant-smiling-camera_114579-92383.jpg",
          alt: "Customer 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/lunch-cafe-olive-women-eating_1303-2349.jpg",
          alt: "Customer 5",
        },
      ]}
      ratingAnimation="blur-reveal"
      avatarsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "rotated-rays-static",
      }}
      tag="تواصل معنا"
      title="نحن هنا لخدمتك"
      description="هل لديك استفسار أو طلب تموين؟ تواصل معنا مباشرة عبر القنوات المتاحة."
      imageSrc="http://img.b2bpic.net/free-photo/beautiful-thanksgiving-meal-concept_23-2148629588.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "عن ثمار",
              href: "#about",
            },
            {
              label: "قائمة الطعام",
              href: "#menu",
            },
          ],
        },
        {
          items: [
            {
              label: "الفروع",
              href: "#",
            },
            {
              label: "تواصل معنا",
              href: "#contact",
            },
          ],
        },
        {
          items: [
            {
              label: "الشروط والأحكام",
              href: "#",
            },
            {
              label: "سياسة الخصوصية",
              href: "#",
            },
          ],
        },
      ]}
      logoText="فلافل ثمار"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}

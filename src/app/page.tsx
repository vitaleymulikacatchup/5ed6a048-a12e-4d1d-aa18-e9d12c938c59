"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import HeroSplitGlobe from '@/components/sections/hero/HeroSplitGlobe';
import MediaSplitTabsAbout from '@/components/sections/about/MediaSplitTabsAbout';
import FeatureCardFourteen from '@/components/sections/feature/FeatureCardFourteen';
import ProductCardSeven from '@/components/sections/product/ProductCardSeven';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import { Globe } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="icon-arrow"
      defaultTextAnimation="background-highlight"
      borderRadius="pill"
      contentWidth="small"
      sizing="largeSizeExtraLargeSpacing"
      background="aurora"
      cardStyle="gradient-radial"
      primaryButtonStyle="layered-depth"
      secondaryButtonStyle="layered"
      headingFontWeight="medium"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="ToyVerse"
          logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765892543209-atlj3crj.jpg"
          logoAlt="ToyVerse logo"
          navItems={[
            { name: "Shop", id: "products" },
            { name: "About", id: "about" },
            { name: "FAQ", id: "faq" },
            { name: "Contact", id: "contact" }
          ]}
          button={{
            text: "Start Shopping",
            href: "products"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitGlobe
          title="Welcome to ToyVerse"
          description="Discover a world of imagination and joy with our curated collection of toys for every age. From classic favorites to the latest releases, we bring happiness to children everywhere."
          tag="Global Toy Selection"
          tagIcon={Globe}
          buttons={[
            { text: "Explore Collection", href: "products" },
            { text: "Learn More", href: "about" }
          ]}
          imagePosition="right"
          className="w-full"
          containerClassName="max-w-7xl mx-auto"
        />
      </div>

      <div id="about" data-section="about">
        <MediaSplitTabsAbout
          title="Why Choose ToyVerse"
          description="We're passionate about bringing joy and learning to children everywhere."
          tabs={[
            {
              id: "quality",
              label: "Quality & Safety",
              description: "Every toy is carefully selected and tested to meet the highest safety standards. We work only with certified manufacturers and conduct rigorous quality checks to ensure your child's wellbeing."
            },
            {
              id: "variety",
              label: "Huge Selection",
              description: "From educational toys to action figures, board games to building blocks, we offer an extensive range of products for all ages and interests. Discover new favorites every time you visit."
            },
            {
              id: "service",
              label: "Exceptional Service",
              description: "Our dedicated team is here to help you find the perfect toy. With expert recommendations and fast shipping, we make shopping enjoyable and hassle-free for families."
            }
          ]}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765892545794-ldtz66tk.jpg"
          imageAlt="ToyVerse team helping customers"
          imagePosition="right"
          useInvertedBackground="noInvert"
          containerClassName="max-w-7xl mx-auto"
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardFourteen
          title="Browse Our Categories"
          description="Explore our diverse range of toy categories designed for every interest and developmental stage"
          textboxLayout="default"
          useInvertedBackground="noInvert"
          features={[
            {
              id: "action",
              title: "Action & Adventure",
              description: "Superhero figures, action toys, and adventure sets for imaginative play",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765892547035-zsvtrud6.png",
              imageAlt: "Action figures and adventure toys"
            },
            {
              id: "building",
              title: "Building & Construction",
              description: "LEGO sets, building blocks, and construction toys for creative builders",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765892548867-zbglur5p.jpg",
              imageAlt: "Colorful building blocks and LEGO"
            },
            {
              id: "plush",
              title: "Plush & Cuddly",
              description: "Stuffed animals, teddy bears, and soft toys for comfort and companionship",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765892550070-unrxw9n0.png",
              imageAlt: "Soft plush toys and stuffed animals"
            }
          ]}
          containerClassName="max-w-7xl mx-auto"
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardSeven
          title="Featured Products"
          description="Check out our bestselling toys that bring smiles to children's faces"
          textboxLayout="default"
          useInvertedBackground="noInvert"
          products={[
            {
              id: "1",
              name: "Robot Action Figure",
              price: "$24.99",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765892551862-cbs42wvx.jpg",
              imageAlt: "Colorful robot toy"
            },
            {
              id: "2",
              name: "Building Block Set",
              price: "$49.99",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765892553036-bvmxuy54.jpg",
              imageAlt: "Brick building blocks"
            },
            {
              id: "3",
              name: "Teddy Bear Plush",
              price: "$19.99",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765892554488-awc55h26.jpg",
              imageAlt: "Soft teddy bear"
            },
            {
              id: "4",
              name: "Wooden Train Set",
              price: "$39.99",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765892555848-h6fc8y29.jpg",
              imageAlt: "Classic wooden train"
            },
            {
              id: "5",
              name: "Family Board Game",
              price: "$29.99",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765892556979-1pa1mb1a.jpg",
              imageAlt: "Fun board game box"
            },
            {
              id: "6",
              name: "Educational Puzzle",
              price: "$34.99",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765892558099-jmexs9ee.jpg",
              imageAlt: "Learning puzzle toy"
            }
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          containerStyle="default"
          containerClassName="max-w-7xl mx-auto"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne
          title="What Our Customers Say"
          description="Parents and children love shopping at ToyVerse"
          textboxLayout="default"
          useInvertedBackground="noInvert"
          testimonials={[
            {
              id: "1",
              name: "Sarah Johnson",
              role: "Parent",
              company: "Happy Family",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765892559284-7yum1oic.jpg",
              imageAlt: "Sarah Johnson"
            },
            {
              id: "2",
              name: "Emma Davis",
              role: "Parent",
              company: "Children's Choice",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765892560614-9royh0cj.jpg",
              imageAlt: "Emma Davis"
            },
            {
              id: "3",
              name: "Michael Chen",
              role: "Parent",
              company: "Family Fun Hub",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765892561944-vnbeakys.jpg",
              imageAlt: "Michael Chen"
            },
            {
              id: "4",
              name: "Lisa Martinez",
              role: "Parent",
              company: "Joy Toys Store",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765892564466-etmvl950.jpg",
              imageAlt: "Lisa Martinez"
            },
            {
              id: "5",
              name: "David Wilson",
              role: "Parent",
              company: "Smile Kidz",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765892565476-ilg5yn67.jpg",
              imageAlt: "David Wilson"
            },
            {
              id: "6",
              name: "Jennifer Lee",
              role: "Parent",
              company: "Play Smart",
              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765892566602-lbgc3rze.jpg",
              imageAlt: "Jennifer Lee"
            }
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          containerStyle="default"
          containerClassName="max-w-7xl mx-auto"
        />
      </div>

      <div id="social-proof" data-section="social-proof">
        <SocialProofOne
          title="Trusted Toy Brands"
          description="We partner with the world's leading toy manufacturers"
          textboxLayout="default"
          useInvertedBackground="noInvert"
          logos={[
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765892567733-43wae9v4.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765892569349-c0wer91o.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765892570412-0papfr1v.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765892571345-t6xub9qr.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765892572737-8p0o52pg.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765892573723-fb7rngld.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765892574824-yxh2tgjw.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765892575912-2oyyunuc.jpg"
          ]}
          speed={50}
          showCard={true}
          containerClassName="max-w-7xl mx-auto"
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitText
          sideTitle="Frequently Asked Questions"
          sideDescription="Everything you need to know about shopping at ToyVerse"
          textPosition="left"
          useInvertedBackground="noInvert"
          animationType="smooth"
          faqs={[
            {
              id: "1",
              title: "What age groups do your toys serve?",
              content: "We offer toys for all ages, from newborns to teenagers. Each product listing includes age recommendations to help parents find age-appropriate options."
            },
            {
              id: "2",
              title: "Are your toys safe and certified?",
              content: "Yes! All our toys meet strict safety standards and certifications. We only stock products from verified manufacturers with proven safety records."
            },
            {
              id: "3",
              title: "How fast is shipping?",
              content: "We offer standard shipping (5-7 business days) and expedited shipping (2-3 business days). Free shipping is available on orders over $50."
            },
            {
              id: "4",
              title: "What's your return policy?",
              content: "We accept returns within 30 days of purchase. Products must be in original condition with all parts included. Refunds are processed within 5-7 business days."
            },
            {
              id: "5",
              title: "Do you offer gift wrapping?",
              content: "Yes! We provide complimentary gift wrapping with personalized messages on all orders over $25."
            }
          ]}
          containerClassName="max-w-7xl mx-auto"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterMedia
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765892576857-awotja84.jpg"
          imageAlt="Toy warehouse filled with colorful toys"
          logoText="ToyVerse"
          logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765892543209-atlj3crj.jpg"
          copyrightText="© 2025 ToyVerse | All Rights Reserved"
          columns={[
            {
              title: "Shop",
              items: [
                { label: "All Products", href: "products" },
                { label: "Action Toys", href: "products" },
                { label: "Building Blocks", href: "products" },
                { label: "Plush Toys", href: "products" }
              ]
            },
            {
              title: "Company",
              items: [
                { label: "About Us", href: "about" },
                { label: "Blog", href: "blog" },
                { label: "Careers", href: "careers" },
                { label: "Contact", href: "contact" }
              ]
            },
            {
              title: "Support",
              items: [
                { label: "FAQ", href: "faq" },
                { label: "Shipping Info", href: "shipping" },
                { label: "Returns", href: "returns" },
                { label: "Help Center", href: "help" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}
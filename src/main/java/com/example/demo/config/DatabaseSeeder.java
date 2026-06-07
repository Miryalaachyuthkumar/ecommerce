package com.example.demo.config;

import com.example.demo.model.Product;
import com.example.demo.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.List;

@Component
public class DatabaseSeeder implements CommandLineRunner {

    @Autowired
    private ProductRepository productRepository;

    @Override
    public void run(String... args) throws Exception {
        if (productRepository.count() == 0) {
            List<Product> products = Arrays.asList(
                Product.builder()
                    .name("AuraSound ANC Headphones")
                    .description("Immerse yourself in pure audio bliss with active noise cancellation, custom acoustic drivers, and up to 40 hours of playtime. Features premium memory foam ear cushions and high-fidelity spatial audio.")
                    .price(199.99)
                    .category("Electronics")
                    .imageUrl("https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80")
                    .stockQuantity(15)
                    .rating(4.8)
                    .reviewCount(124)
                    .discountPercent(10.0)
                    .isFeatured(true)
                    .build(),
                Product.builder()
                    .name("Veloce Mechanical Keyboard")
                    .description("A compact 75% mechanical keyboard designed for both gamers and writers. Features hot-swappable linear red switches, custom double-shot PBT keycaps, and customizable dynamic RGB backlighting.")
                    .price(89.99)
                    .category("Electronics")
                    .imageUrl("https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600&auto=format&fit=crop&q=80")
                    .stockQuantity(25)
                    .rating(4.6)
                    .reviewCount(89)
                    .discountPercent(5.0)
                    .isFeatured(true)
                    .build(),
                Product.builder()
                    .name("Pixel Active Smart Watch")
                    .description("Track your wellness journeys, workouts, and sleep cycles. Features a vibrant AMOLED display, built-in GPS, heart rate monitor, notifications sync, and is water resistant up to 50 meters.")
                    .price(149.99)
                    .category("Electronics")
                    .imageUrl("https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80")
                    .stockQuantity(10)
                    .rating(4.7)
                    .reviewCount(56)
                    .discountPercent(0.0)
                    .isFeatured(true)
                    .build(),
                Product.builder()
                    .name("Urban Nomad Denim Jacket")
                    .description("A rugged, timeless denim jacket crafted from 100% organic cotton denim. Features a classic relaxed fit, button closures, double button-flap chest pockets, and side welt pockets.")
                    .price(79.99)
                    .category("Apparel")
                    .imageUrl("https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600&auto=format&fit=crop&q=80")
                    .stockQuantity(30)
                    .rating(4.5)
                    .reviewCount(42)
                    .discountPercent(15.0)
                    .isFeatured(false)
                    .build(),
                Product.builder()
                    .name("Performance Run Shoes")
                    .description("Designed for ultimate speed and impact protection. Features a breathable engineered mesh upper, energy-returning foam midsoles, and a durable rubber outsole for superior grip.")
                    .price(119.99)
                    .category("Apparel")
                    .imageUrl("https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80")
                    .stockQuantity(12)
                    .rating(4.9)
                    .reviewCount(178)
                    .discountPercent(8.0)
                    .isFeatured(true)
                    .build(),
                Product.builder()
                    .name("Classic Linen Casual Shirt")
                    .description("Stay cool and relaxed all day with this premium 100% linen button-up shirt. Tailored fit, spread collar, and chest pocket. Perfect for warm summer outings or casual business settings.")
                    .price(49.99)
                    .category("Apparel")
                    .imageUrl("https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&auto=format&fit=crop&q=80")
                    .stockQuantity(20)
                    .rating(4.4)
                    .reviewCount(31)
                    .discountPercent(0.0)
                    .isFeatured(false)
                    .build(),
                Product.builder()
                    .name("HydroFlask Insulated Tumbler")
                    .description("Double-wall vacuum insulation keeps your cold drinks ice-cold for up to 24 hours, and hot drinks piping-hot for up to 12 hours. Sweat-free powder-coated exterior with leak-proof straw lid.")
                    .price(34.99)
                    .category("Home & Living")
                    .imageUrl("https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&auto=format&fit=crop&q=80")
                    .stockQuantity(50)
                    .rating(4.7)
                    .reviewCount(203)
                    .discountPercent(12.0)
                    .isFeatured(false)
                    .build(),
                Product.builder()
                    .name("Minimalist Ceramic Vase")
                    .description("Handcrafted white ceramic flower vase with a textured matte glaze. Minimalist modern silhouette complements any home interior. Beautiful on its own or displaying fresh botanical branches.")
                    .price(24.99)
                    .category("Home & Living")
                    .imageUrl("https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=600&auto=format&fit=crop&q=80")
                    .stockQuantity(18)
                    .rating(4.3)
                    .reviewCount(19)
                    .discountPercent(20.0)
                    .isFeatured(false)
                    .build(),
                Product.builder()
                    .name("Scented Soy Candle")
                    .description("Hand-poured candle crafted from 100% soy wax infused with soothing natural lavender, sage, and chamomile essential oils. Lead-free cotton wick provides a clean burn for over 50 hours.")
                    .price(19.99)
                    .category("Home & Living")
                    .imageUrl("https://images.unsplash.com/photo-1603006905003-be475563bc59?w=600&auto=format&fit=crop&q=80")
                    .stockQuantity(40)
                    .rating(4.6)
                    .reviewCount(87)
                    .discountPercent(0.0)
                    .isFeatured(true)
                    .build()
            );

            productRepository.saveAll(products);
            System.out.println(">>> Database seeded with " + products.size() + " premium products with ratings, discounts, and featured flags.");
        } else {
            System.out.println(">>> Database already contains products. Skipping seeding.");
        }
    }
}

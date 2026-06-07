package com.example.demo.service;

import com.example.demo.model.Product;
import com.example.demo.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
public class ProductService {

    @Autowired
    private ProductRepository productRepository;

    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    public List<Product> getFeaturedProducts() {
        return productRepository.findByIsFeaturedTrueOrderByRatingDesc();
    }

    public List<Product> getProductsByCategory(String category) {
        return productRepository.findByCategoryIgnoreCaseOrderByNameAsc(category);
    }

    public List<Product> searchProducts(String search) {
        return productRepository.findByNameContainingIgnoreCaseOrDescriptionContainingIgnoreCaseOrderByNameAsc(search, search);
    }

    public Optional<Product> getProductById(Long id) {
        return productRepository.findById(id);
    }

    @Transactional
    public Product createProduct(Product product) {
        if (product.getStockQuantity() == null) {
            product.setStockQuantity(0);
        }
        if (product.getRating() == null) {
            product.setRating(0.0);
        }
        if (product.getReviewCount() == null) {
            product.setReviewCount(0);
        }
        if (product.getDiscountPercent() == null) {
            product.setDiscountPercent(0.0);
        }
        if (product.getIsFeatured() == null) {
            product.setIsFeatured(false);
        }
        return productRepository.save(product);
    }

    @Transactional
    public Product updateProduct(Long id, Product productDetails) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Product not found with ID: " + id));

        if (productDetails.getName() != null) {
            product.setName(productDetails.getName());
        }
        if (productDetails.getDescription() != null) {
            product.setDescription(productDetails.getDescription());
        }
        if (productDetails.getPrice() != null) {
            product.setPrice(productDetails.getPrice());
        }
        if (productDetails.getImageUrl() != null) {
            product.setImageUrl(productDetails.getImageUrl());
        }
        if (productDetails.getCategory() != null) {
            product.setCategory(productDetails.getCategory());
        }
        if (productDetails.getStockQuantity() != null) {
            product.setStockQuantity(productDetails.getStockQuantity());
        }
        if (productDetails.getDiscountPercent() != null) {
            product.setDiscountPercent(productDetails.getDiscountPercent());
        }
        if (productDetails.getIsFeatured() != null) {
            product.setIsFeatured(productDetails.getIsFeatured());
        }

        return productRepository.save(product);
    }

    @Transactional
    public void deleteProduct(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Product not found with ID: " + id));
        productRepository.delete(product);
    }

    @Transactional
    public Product updateProductRating(Long id, Double rating, Integer reviewCount) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Product not found with ID: " + id));

        if (rating != null && rating >= 0 && rating <= 5) {
            product.setRating(rating);
        }
        if (reviewCount != null && reviewCount >= 0) {
            product.setReviewCount(reviewCount);
        }

        return productRepository.save(product);
    }

    public List<Product> getTopRatedProducts(int limit) {
        return productRepository.findTopRatedProducts(limit);
    }

    public List<Product> getDiscountedProducts() {
        return productRepository.findByDiscountPercentGreaterThanOrderByDiscountPercentDesc(0.0);
    }
}

package com.example.demo.repository;

import com.example.demo.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
    
    List<Product> findByCategoryIgnoreCase(String category);
    
    List<Product> findByCategoryIgnoreCaseOrderByNameAsc(String category);
    
    List<Product> findByNameContainingIgnoreCaseOrCategoryContainingIgnoreCase(String name, String category);
    
    List<Product> findByNameContainingIgnoreCaseOrDescriptionContainingIgnoreCaseOrderByNameAsc(String name, String description);
    
    List<Product> findByIsFeaturedTrueOrderByRatingDesc();
    
    List<Product> findByDiscountPercentGreaterThanOrderByDiscountPercentDesc(Double percent);
    
    @Query("SELECT p FROM Product p ORDER BY p.rating DESC LIMIT :limit")
    List<Product> findTopRatedProducts(@Param("limit") int limit);
}

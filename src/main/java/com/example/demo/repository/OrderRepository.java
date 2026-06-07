package com.example.demo.repository;

import com.example.demo.model.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findAllByOrderByOrderDateDesc();
    
    List<Order> findByCustomerEmailIgnoreCaseOrderByOrderDateDesc(String email);
    
    List<Order> findByStatusOrderByOrderDateDesc(Order.OrderStatus status);
    
    List<Order> findByCustomerNameContainingIgnoreCase(String name);
}

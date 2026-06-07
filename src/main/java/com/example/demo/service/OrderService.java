package com.example.demo.service;

import com.example.demo.model.Order;
import com.example.demo.model.OrderItem;
import com.example.demo.model.Product;
import com.example.demo.repository.OrderRepository;
import com.example.demo.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private ProductRepository productRepository;

    @Transactional
    public Order createOrder(Order orderInput) {
        if (orderInput.getItems() == null || orderInput.getItems().isEmpty()) {
            throw new IllegalArgumentException("Order must contain at least one item");
        }

        Order order = new Order();
        order.setCustomerName(orderInput.getCustomerName());
        order.setCustomerEmail(orderInput.getCustomerEmail());
        order.setCustomerPhone(orderInput.getCustomerPhone());
        order.setShippingAddress(orderInput.getShippingAddress());
        order.setSpecialNotes(orderInput.getSpecialNotes());
        order.setStatus(Order.OrderStatus.PENDING);
        order.setOrderDate(LocalDateTime.now());
        order.setExpectedDelivery(LocalDateTime.now().plusDays(7));

        double totalAmount = 0.0;
        double taxAmount = 0.0;

        for (OrderItem itemInput : orderInput.getItems()) {
            Product product = productRepository.findById(itemInput.getProduct().getId())
                    .orElseThrow(() -> new IllegalArgumentException(
                            "Product not found with ID: " + itemInput.getProduct().getId()));

            if (product.getStockQuantity() < itemInput.getQuantity()) {
                throw new IllegalArgumentException(
                        "Insufficient stock for product: " + product.getName() 
                        + ". Available: " + product.getStockQuantity() 
                        + ", Ordered: " + itemInput.getQuantity());
            }

            product.setStockQuantity(product.getStockQuantity() - itemInput.getQuantity());
            productRepository.save(product);

            OrderItem orderItem = OrderItem.builder()
                    .product(product)
                    .quantity(itemInput.getQuantity())
                    .price(product.getDiscountedPrice())
                    .discountPercent(product.getDiscountPercent())
                    .build();

            order.getItems().add(orderItem);
            totalAmount += orderItem.getLineTotal();
        }

        taxAmount = totalAmount * 0.08; // 8% tax
        order.setTaxAmount(taxAmount);
        order.setTotalAmount(totalAmount + taxAmount);
        return orderRepository.save(order);
    }

    public List<Order> getAllOrders() {
        return orderRepository.findAllByOrderByOrderDateDesc();
    }

    public List<Order> getOrdersByEmail(String email) {
        return orderRepository.findByCustomerEmailIgnoreCaseOrderByOrderDateDesc(email);
    }

    public Optional<Order> getOrderById(Long orderId) {
        return orderRepository.findById(orderId);
    }

    @Transactional
    public Order updateOrderStatus(Long orderId, Order.OrderStatus status) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new IllegalArgumentException("Order not found with ID: " + orderId));

        if (status == Order.OrderStatus.CANCELLED && order.getStatus() != Order.OrderStatus.CANCELLED) {
            for (OrderItem item : order.getItems()) {
                Product product = item.getProduct();
                product.setStockQuantity(product.getStockQuantity() + item.getQuantity());
                productRepository.save(product);
            }
        }

        order.setStatus(status);
        
        if (status == Order.OrderStatus.SHIPPED) {
            order.setTrackingNumber("TRK" + System.currentTimeMillis());
        }
        
        return orderRepository.save(order);
    }

    @Transactional
    public Order updateOrder(Long orderId, Order orderDetails) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new IllegalArgumentException("Order not found with ID: " + orderId));

        if (!"PENDING".equals(order.getStatus().toString())) {
            throw new IllegalArgumentException("Cannot modify order with status: " + order.getStatus());
        }

        order.setCustomerName(orderDetails.getCustomerName());
        order.setCustomerEmail(orderDetails.getCustomerEmail());
        order.setCustomerPhone(orderDetails.getCustomerPhone());
        order.setShippingAddress(orderDetails.getShippingAddress());
        order.setSpecialNotes(orderDetails.getSpecialNotes());

        return orderRepository.save(order);
    }

    @Transactional
    public void deleteOrder(Long orderId) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new IllegalArgumentException("Order not found with ID: " + orderId));

        if (order.getStatus() != Order.OrderStatus.PENDING) {
            throw new IllegalStateException("Can only delete pending orders");
        }

        for (OrderItem item : order.getItems()) {
            Product product = item.getProduct();
            product.setStockQuantity(product.getStockQuantity() + item.getQuantity());
            productRepository.save(product);
        }

        orderRepository.delete(order);
    }
}

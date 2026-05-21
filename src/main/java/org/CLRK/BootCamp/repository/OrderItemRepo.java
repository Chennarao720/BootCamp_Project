package org.CLRK.BootCamp.repository;

import org.CLRK.BootCamp.entity.OrderItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface OrderItemRepo
        extends JpaRepository<OrderItem, Long> {
}
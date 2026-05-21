package org.CLRK.BootCamp.repository;

import org.CLRK.BootCamp.entity.Order;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderRepo extends JpaRepository<Order, Long> {
}

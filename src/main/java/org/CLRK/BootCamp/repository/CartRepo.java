package org.CLRK.BootCamp.repository;

import java.util.List;
import java.util.Optional;

import org.CLRK.BootCamp.dto.Register;
import org.CLRK.BootCamp.entity.Cart;
import org.CLRK.BootCamp.entity.Course;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface CartRepo extends JpaRepository<Cart, Long> {
    List<Cart> findByUser(Register user);
    boolean existsByUserAndCourse(Register user, Course course);
    
    @Query("SELECT c.course.id FROM Cart c WHERE c.user = :user")
    List<Long> findCourseIdsByUser(@Param("user") Register user);
    
    Optional<Cart> findByUserAndCourse(Register user, Course course);
    List<Cart> findByUserEmail(String email);

    void deleteByUserAndCourse(Register user, Course course);
    void deleteByUserEmail(String email);

}

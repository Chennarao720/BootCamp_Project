package org.CLRK.BootCamp.dao;

import java.util.List;
import java.util.Optional;

import org.CLRK.BootCamp.dto.CreateBootcamp;
import org.CLRK.BootCamp.dto.Register;
import org.CLRK.BootCamp.entity.Cart;
import org.CLRK.BootCamp.entity.Course;
import org.CLRK.BootCamp.entity.CourseVideo;
import org.CLRK.BootCamp.entity.Order;
import org.CLRK.BootCamp.entity.OrderItem;
import org.CLRK.BootCamp.entity.WatchList;
import org.CLRK.BootCamp.repository.CartRepo;
import org.CLRK.BootCamp.repository.CoureseRepo;
import org.CLRK.BootCamp.repository.CourseVideoRepo;
import org.CLRK.BootCamp.repository.CreateBootcampRepo;
import org.CLRK.BootCamp.repository.OrderItemRepo;
import org.CLRK.BootCamp.repository.OrderRepo;
import org.CLRK.BootCamp.repository.RegisterRepo;
import org.CLRK.BootCamp.repository.WatchListRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;

import jakarta.transaction.Transactional;

@Repository
public class RegisterDao {

    @Autowired
    private RegisterRepo repo;

    @Autowired
    private CoureseRepo courses;

    @Autowired
    private CreateBootcampRepo boot;

    @Autowired
    private CartRepo cartRepo;

    @Autowired
    private OrderRepo orderRepo;

    @Autowired
    private OrderItemRepo orderItemRepo;
    
    @Autowired
    private WatchListRepo watchListRepo;
    
    @Autowired
    private CourseVideoRepo videoRepo;


    /* ================= USER ================= */

    public void register(Register reg) {
        repo.save(reg);
    }

    public Register fetch(String email) {
        return repo.login(email);
    }

    /* ================= BOOTCAMP ================= */

    public void createBootcamp(CreateBootcamp bootcamp) {
        boot.save(bootcamp);
    }

    public CreateBootcamp findBootcampById(Long id) {
        return boot.findById(id).orElse(null);
    }

    public List<CreateBootcamp> findAll() {
        return boot.findAll();
    }

    public CreateBootcamp update(CreateBootcamp camp) {
        return boot.save(camp);
    }

    public void deleteboot(Long id) {
        boot.deleteCoursesByBootcampId(id);
    }

    public void deletebootcamp(Long id) {
        boot.deleteById(id);
    }

    /* ================= COURSE ================= */

    public Course saveCourse(Course course) {
        return courses.save(course);
    }

    public List<Course> findAllcourse() {
        return courses.findAll();
    }

    public Optional<Course> findCourse(Long id) {
        return courses.findById(id);
    }

    public Course updatecourse(Course course) {
        return courses.save(course);
    }

    public void deletecourse(Long id) {
        courses.deleteById(id);
    }

    /* ================= CART ================= */

    public void addToCart(Long courseId, Register user) {

        Course course = courses.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found"));

        Optional<Cart> existingCart =
                cartRepo.findByUserAndCourse(user, course);

        if (existingCart.isPresent()) {
            Cart cart = existingCart.get();
            cart.setQuantity(cart.getQuantity() + 1);
            cartRepo.save(cart);
            return;
        }

        Cart cart = new Cart();
        cart.setUser(user);
        cart.setCourse(course);
        cart.setQuantity(1);

        cartRepo.save(cart);
    }

    public void incrementCourse(Register user, Long courseId) {

        Course course = courses.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found"));

        Cart cart = cartRepo.findByUserAndCourse(user, course)
                .orElseThrow(() -> new RuntimeException("Course not in cart"));

        cart.setQuantity(cart.getQuantity() + 1);
        cartRepo.save(cart);
    }

    public void decrementCourse(Register user, Long courseId) {

        Course course = courses.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found"));

        Cart cart = cartRepo.findByUserAndCourse(user, course)
                .orElseThrow(() -> new RuntimeException("Course not in cart"));

        if (cart.getQuantity() > 1) {
            cart.setQuantity(cart.getQuantity() - 1);
            cartRepo.save(cart);
        }
    }

    public List<Cart> getCart(Register user) {
        return cartRepo.findByUser(user);
    }

    public List<Long> getCartCourseIds(Register user) {
        return cartRepo.findCourseIdsByUser(user);
    }

    @Transactional
    public void removeCourseFromCart(Long courseId, Register user) {

        Course course = courses.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found"));

        cartRepo.deleteByUserAndCourse(user, course);
    }

    /* ================= ORDER ================= */

    public Order saveOrder(Order order) {
        return orderRepo.save(order);
    }

    public Order updateOrder(Order order) {
        return orderRepo.save(order);
    }

    public void saveOrderItem(OrderItem item) {
        orderItemRepo.save(item);
    }

    public Optional<Order> findOrderById(Long orderId) {
        return orderRepo.findById(orderId);
    }

    public List<Cart> getUserCart(Register user) {
        return cartRepo.findByUser(user);
    }

    public void clearCart(Register user) {
        cartRepo.deleteAll(cartRepo.findByUser(user));
    }
    

    public void addToWatchList(Register user, Course course) {

        if (!watchListRepo.existsByUserEmailAndCourseId(
                user.getEmail(), course.getId())) {

            WatchList w = new WatchList();
            w.setUser(user);
            w.setCourse(course);

            watchListRepo.save(w);
        }
    }

    public List<WatchList> getWatchList(Register user) {
        return watchListRepo.findByUserEmail(user.getEmail());
    }
    
    public CourseVideo save(CourseVideo video) {
        return videoRepo.save(video);
    }

    public List<CourseVideo> findAllByCourse(Course course) {
        return videoRepo.findByCourse(course);
    }

    public List<CourseVideo> findDemoVideos(Course course) {
        return videoRepo.findByCourseAndIsDemoTrue(course);
    }
    
}


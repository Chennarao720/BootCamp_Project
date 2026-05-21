package org.CLRK.BootCamp.service;


import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import org.CLRK.BootCamp.dao.RegisterDao;
import org.CLRK.BootCamp.dto.CreateBootcamp;
import org.CLRK.BootCamp.dto.CreateCourse;
import org.CLRK.BootCamp.dto.Register;
import org.CLRK.BootCamp.entity.Cart;
import org.CLRK.BootCamp.entity.Course;
import org.CLRK.BootCamp.entity.CourseVideo;
import org.CLRK.BootCamp.repository.CoureseRepo;
import org.CLRK.BootCamp.repository.CreateBootcampRepo;
import org.CLRK.BootCamp.repository.WatchListRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import jakarta.transaction.Transactional;
import org.CLRK.BootCamp.entity.Order;
import org.CLRK.BootCamp.entity.OrderItem;
import org.CLRK.BootCamp.entity.WatchList;

@Service
public class RegisterService {

	@Autowired
	private RegisterDao dao;
	
	 @Autowired
	    private CoureseRepo courseRepo;

	    @Autowired
	    private WatchListRepo watchListRepo;
	
	public void registerservice(Register reg) {
		dao.register(reg);
	}
	
	public Register find(Register reg) {
		Register Dao=dao.fetch(reg.getEmail());
		if(Dao!=null) {
		if(reg.getPassword().equals(Dao.getPassword())){
			return Dao;
		}
		else {
			return null;//CE
		}
		}
		else {
			return null;//CE
		}
	}
	
	 public Course createCourse(Long bootcampId, CreateCourse dto) {

	       CreateBootcamp bootcamp = dao.findBootcampById(bootcampId);

	        if (bootcamp == null) {
	            throw new RuntimeException("Bootcamp not found");
	        }

	        Course course = new Course();
	        course.setTitle(dto.getTitle());
	        course.setDescription(dto.getDescription());
	        course.setDuration(dto.getDuration());
	        course.setPrice(dto.getPrice());
	        course.setMinimumSkill(dto.getMinimumSkill());
	        course.setScholarshipAvailable(dto.isScholarshipAvailable());
	        course.setImage(dto.getImage());
	        course.setBootcamp(bootcamp);

	        return dao.saveCourse(course);
	    }
	 
	public void bootcamp(CreateBootcamp boot) {
		dao.createBootcamp(boot);
	}
	
	public CreateBootcamp findBootById(Long id) {
		return dao.findBootcampById(id);
	}
	
	public List<CreateBootcamp> find(){
		List<CreateBootcamp> boot=dao.findAll();
		if(boot!=null) {
			return boot;
		}
		else {
			return null;
		}
	}
	
	public List<Course>findall(){
		List<Course> cou=dao.findAllcourse();
		if(cou!=null) {
			return cou;
		}
		else {
			return null;
		}
	}
	
	public Optional<Course> findcourse(Long id) {
		Optional<Course> cou=dao.findCourse(id);
		if(cou!=null) {
			return cou;
		}
		else {
			return null;
		}
	}
	public void deletecourse(Long id) {

	    if (!dao.findCourse(id).isPresent()) {
	        throw new RuntimeException("Course not found");
	    }

	    dao.deletecourse(id); // ✅ correct
	}
	
	
	
	@Transactional
	public void deletecamp(Long id) {

	    CreateBootcamp bootcamp = dao.findBootcampById(id);
	    if (bootcamp == null) {
	        throw new RuntimeException("Bootcamp not found");
	    }
	      dao.deleteboot(id);   
	      dao.deletebootcamp(id);
	     
	}

	
	public CreateBootcamp updatecamp(CreateBootcamp camp, Long id) {

	    CreateBootcamp userDb = dao.findBootcampById(id);

	    if (userDb == null) {
	        throw new RuntimeException("Bootcamp not found");
	    }

	    userDb.setName(camp.getName());
	    userDb.setEmail(camp.getEmail());
	    userDb.setDescription(camp.getDescription());
	    userDb.setWebsite(camp.getWebsite());
	    userDb.setAddress(camp.getAddress());
	    userDb.setCareers(camp.getCareers());
	    userDb.setPhoto(camp.getPhoto());

	    return dao.update(userDb); // save existing entity
	}
	
	public Course update(Course cou, Long id) {

	    Course userdb = dao.findCourse(id)
	            .orElseThrow(() -> new RuntimeException("Course not found"));

	    userdb.setTitle(cou.getTitle());
	    userdb.setDescription(cou.getDescription());
	    userdb.setDuration(cou.getDuration());
	    userdb.setPrice(cou.getPrice());
	    userdb.setMinimumSkill(cou.getMinimumSkill());
	    userdb.setScholarshipAvailable(cou.isScholarshipAvailable());
	    userdb.setImage(cou.getImage());

	    return dao.updatecourse(userdb);
	}

	public void addCourseToCart(Long courseId, Register user) {
	    dao.addToCart(courseId, user);
	}
	public Register findByEmail(String email) {
	    return dao.fetch(email); // uses repo.login(email)
	}
	
	public List<Long> getCartCourseIds(Register user) {
	    return dao.getCartCourseIds(user);
	}

    @Transactional
	public void removeCourseFromCart(Long courseId, Register user) {
	    dao.removeCourseFromCart(courseId, user);
	}

    public void incrementCartCourse(Register user, Long courseId) {
        dao.incrementCourse(user, courseId);
    }

    public void decrementCartCourse(Register user, Long courseId) {
        dao.decrementCourse(user, courseId);
    }

    public List<Cart> getCart(Register user) {
        return dao.getCart(user);
    }

    
    @Transactional
    public Order createOrder(Register user) {

        List<Cart> cartItems = dao.getUserCart(user);
        if (cartItems.isEmpty()) {
            throw new RuntimeException("Cart is empty");
        }

        double totalAmount = cartItems.stream()
                .mapToDouble(c -> c.getCourse().getPrice() * c.getQuantity())
                .sum();

        Order order = new Order();
        order.setUser(user);
        order.setTotalAmount(totalAmount);
        order.setStatus("CREATED");

        // 🔥 SAVE ORDER FIRST
        Order savedOrder = dao.saveOrder(order);

        List<OrderItem> orderItems = new ArrayList<>();

        for (Cart cart : cartItems) {
            OrderItem item = new OrderItem();
            item.setOrder(savedOrder);
            item.setCourse(cart.getCourse());
            item.setQuantity(cart.getQuantity());
            item.setPrice(cart.getCourse().getPrice());

            orderItems.add(item);
        }

        // 🔥 ATTACH ITEMS TO ORDER
        savedOrder.setItems(orderItems);

        // 🔥 SAVE ORDER AGAIN (CRITICAL LINE)
        dao.updateOrder(savedOrder);

        return savedOrder;
    }

		
    @Transactional
    public void markOrderPaid(Long orderId) {

        Order order = dao.findOrderById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        order.setStatus("PAID");
        dao.updateOrder(order);

        // 🔥 ADD COURSES TO WATCHLIST
        for (OrderItem item : order.getItems()) {
            dao.addToWatchList(
                order.getUser(),
                item.getCourse()
            );
        }
    }

    
    @Transactional
    public void clearCart(Register user) {
        dao.clearCart(user);
    }
    
    @Transactional
    public void completePurchase(Register user,Course cou) {
        dao.addToWatchList(user,cou);
    }

    public List<WatchList> getMyCourses(Register user) {
        return dao.getWatchList(user);
    }
    
    public List<CourseVideo> getVideos(Long courseId, Register user) {

        Course course = courseRepo.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found"));

        // user NOT logged in → demo only
        if (user == null) {
            return dao.findDemoVideos(course);
        }

        // check purchase
        boolean purchased = watchListRepo
                .existsByUserEmailAndCourseId(user.getEmail(), courseId);

        if (purchased) {
            return dao.findAllByCourse(course); // FULL ACCESS
        }

        return dao.findDemoVideos(course); // DEMO ONLY
    }

    /* ADMIN: add videos */
    public CourseVideo addVideo(CourseVideo video, Long courseId) {

        Course course = courseRepo.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found"));

        video.setCourse(course);
        return dao.save(video);
    }

	}




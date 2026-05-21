package org.CLRK.BootCamp.controller;

import java.util.HashMap;
import java.util.Map;
import java.util.List;
import org.CLRK.BootCamp.config.JwtUtil;
import org.CLRK.BootCamp.dto.CartResponse;
import org.CLRK.BootCamp.dto.CreateBootcamp;
import org.CLRK.BootCamp.dto.CreateCourse;
import org.CLRK.BootCamp.dto.Register;
import org.CLRK.BootCamp.entity.Cart;
import org.CLRK.BootCamp.entity.Course;
import org.CLRK.BootCamp.entity.CourseVideo;
import org.CLRK.BootCamp.repository.CartRepo;
import org.CLRK.BootCamp.repository.CoureseRepo;
import org.CLRK.BootCamp.service.RegisterService;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import com.razorpay.RazorpayClient;

import org.CLRK.BootCamp.entity.Order;

@RestController
@RequestMapping("/bootcamp")
public class RegisterController {
	
	@Value("${razorpay.key}")
	private String razorpayKey;

	@Value("${razorpay.secret}")
	private String razorpaySecret;

	


    @Autowired
    private RegisterService ser;

    @Autowired
    private JwtUtil jwtUtil;   // ✅ REQUIRED

    @PostMapping("/register")
    public Map<String, Object> saveRegister(@RequestBody Register reg) {

        ser.registerservice(reg);

        return Map.of(
            "message", "User registered successfully",
            "role", reg.getRole()
        );
    }

    @PostMapping("/{bootcampId}/course")
    public Map<String, Object> createCourse(
            @PathVariable Long bootcampId,
            @RequestBody CreateCourse dto,
            Authentication authentication) {

        Course course = ser.createCourse(bootcampId, dto);

        Map<String, Object> response = new HashMap<>();
        response.put("message", "Course created successfully");
        response.put("courseId", course.getId());
        response.put("title", course.getTitle());
        response.put("bootcampId", bootcampId);
        response.put("createdBy", authentication.getName());

        return response;
    }


    @PostMapping("/createbootcamp")
    public Map<String, Object> saveBootcamp(
            @RequestBody CreateBootcamp boot,
            Authentication authentication) {

        // 🔐 Token validated before reaching here
        String username = authentication.getName();  // from JWT

        ser.bootcamp(boot);

        Map<String, Object> response = new HashMap<>();
        response.put("message", "bootcamp created successfully");
        response.put("title", boot.getName());
        response.put("createdBy", username);

        return response;
    }

    
    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@RequestBody Register reg) {

        Register user = ser.find(reg); // validate email & password

        if (user == null) {
            return ResponseEntity
                    .status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of(
                            "success", false,
                            "message", "Invalid email or password"
                    ));
        }

        String token = jwtUtil.generateToken(
                user.getEmail(),
                user.getRole()
        );

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("token", token);
        response.put("user", user);   // 👈 FULL USER OBJECT

        return ResponseEntity.ok(response);
    }

    
    @GetMapping("/findall")
    public List<CreateBootcamp> findall() {
    	return ser.find();   
    }
    
    @GetMapping("/findallcourses")
    public List<Course> findcourse() {
    	return ser.findall();   
    }
    
    @DeleteMapping("/deletecourse/{id}")
    public Map<String, Object> deleteCourse(@PathVariable Long id) {
        ser.deletecourse(id);

        return Map.of(
            "message", "Course deleted successfully",
            "courseId", id
        );
    }
    
    @DeleteMapping("/deletebootcamp/{id}")
    public Map<String, Object> deleteboot(@PathVariable Long id) {
        ser.deletecamp(id);

        return Map.of(
            "message", "bootcamp deleted successfully",
            "courseId", id
        );
    }
    
    @PutMapping("/updatebootcamp/{id}")
    public Map<String, Object> updatebootcamp(
            @PathVariable Long id,
            @RequestBody CreateBootcamp camp) {

        ser.updatecamp(camp, id);   // ✅ ORDER FIXED

        return Map.of(
            "message", "bootcamp updated successfully",
            "bootcampdetails", camp
        );
    }
    
    @PutMapping("/updatebootcourse/{id}")
    public Map<String, Object> updatebootcourse(
            @PathVariable Long id,
            @RequestBody Course cou) {

        ser.update(cou, id);   // ✅ ORDER FIXED

        return Map.of(
            "message", "bootcamp updated successfully",
            "bootcampdetails", cou
        );
    }

@GetMapping("/bootbyid/{id}")
public CreateBootcamp findbyidcamp(@PathVariable Long id) {
	return ser.findBootById(id);
}

   @PostMapping("/cart/add/{courseId}")
   public Map<String, String> addToCart(
        @PathVariable Long courseId,
        Authentication auth) {

    Register user =ser.findByEmail(auth.getName());

    ser.addCourseToCart(courseId, user);

    return Map.of("message", "Course added to cart");
}

   @GetMapping("/cart/course-ids")
   public List<Long> getCartCourseIds(Authentication auth) {

       // 🔐 email comes from JWT subject
       String email = auth.getName();

       Register user = ser.findByEmail(email);

       return ser.getCartCourseIds(user);
   }
   
   @GetMapping("/cart")
   public List<CartResponse> getCart(Authentication auth) {

       Register user = ser.findByEmail(auth.getName());

       return ser.getCart(user).stream()
           .map(c -> new CartResponse(
               c.getCourse().getId(),
               c.getCourse().getTitle(),
               c.getQuantity(),
               c.getCourse().getPrice(),
               c.getCourse().getDuration()
           ))
           .toList();
   }



   @DeleteMapping("/cart/remove/{courseId}")
   public Map<String, String> removeFromCart(
           @PathVariable Long courseId,
           Authentication auth) {

       // email comes from JWT subject
       String email = auth.getName();

       Register user = ser.findByEmail(email);

       ser.removeCourseFromCart(courseId, user);

       return Map.of("message", "Course removed from cart");
   }

   @PostMapping("/cart/increment/{courseId}")
   public Map<String, String> incrementCart(
           @PathVariable Long courseId,
           Authentication auth) {

       Register user = ser.findByEmail(auth.getName());
       ser.incrementCartCourse(user, courseId);

       return Map.of("message", "Quantity increased");
   }

   @PostMapping("/cart/decrement/{courseId}")
   public Map<String, String> decrementCart(
           @PathVariable Long courseId,
           Authentication auth) {

       Register user = ser.findByEmail(auth.getName());
       ser.decrementCartCourse(user, courseId);

       return Map.of("message", "Quantity decreased");
   }

   
   @PostMapping("/order/create")
   public Map<String, Object> createOrder(Authentication auth) {

       Register user = ser.findByEmail(auth.getName());

       Order order = ser.createOrder(user);

       return Map.of(
           "message", "Order created successfully",
           "orderId", order.getId(),
           "amount", order.getTotalAmount()
       );
   }
   
   @PostMapping("/payment/verify")
   public Map<String, Object> verifyPayment(
           @RequestBody Map<String, String> payload,
           Authentication auth) {

       String orderId = payload.get("orderId");

       if (orderId == null) {
           throw new RuntimeException("Invalid payment data");
       }

       Register user = ser.findByEmail(auth.getName());

       ser.markOrderPaid(Long.valueOf(orderId)); // adds watchlist
       ser.clearCart(user);

       return Map.of(
           "success", true,
           "message", "Payment verified & courses added to watchlist"
       );
   }


   @GetMapping("/watchlist")
   public List<CartResponse> getWatchList(Authentication auth) {

       Register user = ser.findByEmail(auth.getName());

       return ser.getMyCourses(user)
           .stream()
           .map(w -> new CartResponse(
               w.getCourse().getId(),
               w.getCourse().getTitle(),
               1,
               w.getCourse().getPrice(),
               w.getCourse().getDuration()
           ))
           .toList();
   }



  
   @PostMapping("/order/razorpay")
   public ResponseEntity<?> createRazorpayOrder(Authentication auth) {

       try {
           // 1️⃣ Get user
           Register user = ser.findByEmail(auth.getName());

           // 2️⃣ Get cart
           List<Cart> cartItems = ser.getCart(user);
           if (cartItems.isEmpty()) {
               return ResponseEntity.badRequest().body(Map.of(
                       "success", false,
                       "message", "Cart is empty"
               ));
           }

           // 3️⃣ Calculate total amount (₹)
           double totalAmount = cartItems.stream()
                   .mapToDouble(c -> c.getCourse().getPrice() * c.getQuantity())
                   .sum();

           if (totalAmount <= 0) {
               return ResponseEntity.badRequest().body(Map.of(
                       "success", false,
                       "message", "Invalid amount"
               ));
           }

           // 4️⃣ CREATE DB ORDER (🔥 IMPORTANT)
           Order order = ser.createOrder(user);

           int razorpayAmount = (int) (order.getTotalAmount() * 100); // paise

           // 5️⃣ Razorpay client
           RazorpayClient client =
                   new RazorpayClient(razorpayKey, razorpaySecret);

           JSONObject options = new JSONObject();
           options.put("amount", razorpayAmount);
           options.put("currency", "INR");
           options.put("receipt", "order_" + order.getId());

           com.razorpay.Order razorpayOrder = client.orders.create(options);

           // 6️⃣ SEND EVERYTHING FRONTEND EXPECTS
           return ResponseEntity.ok(Map.of(
                   "key", razorpayKey,
                   "amount", order.getTotalAmount(),
                   "razorpayOrderId", razorpayOrder.get("id"),
                   "orderId", order.getId()   // 🔥 THIS FIXES EVERYTHING
           ));

       } catch (com.razorpay.RazorpayException e) {
           return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of(
                   "success", false,
                   "message", e.getMessage()
           ));
       }
   }
   
   
   @GetMapping("/course/{courseId}/videos")
   public List<CourseVideo> getVideos(
           @PathVariable Long courseId,
           Authentication auth) {

       Register user = null;

       if (auth != null) {
           user = ser.findByEmail(auth.getName());
       }

       return ser.getVideos(courseId, user);
   }

   /* 🔐 ADMIN: ADD VIDEO */
   @PostMapping("/course/{courseId}/video")
   public CourseVideo addVideo(
           @PathVariable Long courseId,
           @RequestBody CourseVideo video) {
	   
       return ser.addVideo(video, courseId);
   }
}





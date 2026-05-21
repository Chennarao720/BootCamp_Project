package org.CLRK.BootCamp.repository;


import java.util.List;

import org.CLRK.BootCamp.entity.Course;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CoureseRepo extends JpaRepository<Course, Long>{
	 List<Course> findByBootcampId(Long bootcampId);
	
}

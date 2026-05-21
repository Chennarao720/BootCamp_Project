package org.CLRK.BootCamp.repository;

import org.CLRK.BootCamp.dto.CreateBootcamp;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;


public interface CreateBootcampRepo extends JpaRepository<CreateBootcamp, Long>{

	@Modifying
	@Query("DELETE FROM Course c WHERE c.bootcamp.id = :bootcampId")
	void deleteCoursesByBootcampId(Long bootcampId);
}

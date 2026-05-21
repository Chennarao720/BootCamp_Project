package org.CLRK.BootCamp.repository;


import org.CLRK.BootCamp.dto.Register;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;



public interface RegisterRepo extends JpaRepository<Register, String>{

	@Query("select u from Register u where u.email=?1")
	Register login(String email);
	
	
	
}

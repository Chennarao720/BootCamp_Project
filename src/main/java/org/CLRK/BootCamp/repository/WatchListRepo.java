package org.CLRK.BootCamp.repository;

import java.util.List;

import org.CLRK.BootCamp.entity.WatchList;
import org.springframework.data.jpa.repository.JpaRepository;

public interface WatchListRepo extends JpaRepository<WatchList, Long> {

    List<WatchList> findByUserEmail(String email);

    boolean existsByUserEmailAndCourseId(String email, Long courseId);
}

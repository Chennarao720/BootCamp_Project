package org.CLRK.BootCamp.repository;

import java.util.List;

import org.CLRK.BootCamp.entity.Course;
import org.CLRK.BootCamp.entity.CourseVideo;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CourseVideoRepo extends JpaRepository<CourseVideo, Long> {

    List<CourseVideo> findByCourse(Course course);

    List<CourseVideo> findByCourseAndIsDemoTrue(Course course);
}

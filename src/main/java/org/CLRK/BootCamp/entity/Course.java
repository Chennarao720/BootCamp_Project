package org.CLRK.BootCamp.entity;

import java.util.ArrayList;
import java.util.List;

import org.CLRK.BootCamp.dto.CreateBootcamp;

import jakarta.persistence.*;

@Entity
public class Course {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    private String duration;
    private double price;

    private String minimumSkill;
    private boolean scholarshipAvailable;
    private String image;

    @ManyToOne
    @JoinColumn(name = "bootcamp_id", nullable = false)
    private CreateBootcamp bootcamp;
    
    @OneToMany(mappedBy = "course", cascade = CascadeType.ALL)
    private List<CourseVideo> videos = new ArrayList<>();


	public List<CourseVideo> getVideos() {
		return videos;
	}

	public void setVideos(List<CourseVideo> videos) {
		this.videos = videos;
	}

	@Override
	public String toString() {
		return "Course [id=" + id + ", title=" + title + ", description=" + description + ", duration=" + duration
				+ ", price=" + price + ", minimumSkill=" + minimumSkill + ", scholarshipAvailable="
				+ scholarshipAvailable + ", image=" + image + ", bootcamp=" + bootcamp + ", videos=" + videos + "]";
	}

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public String getTitle() {
		return title;
	}

	public void setTitle(String title) {
		this.title = title;
	}

	public String getDescription() {
		return description;
	}

	public void setDescription(String description) {
		this.description = description;
	}

	public String getDuration() {
		return duration;
	}

	public void setDuration(String duration) {
		this.duration = duration;
	}

	public double getPrice() {
		return price;
	}

	public void setPrice(double price) {
		this.price = price;
	}

	public String getMinimumSkill() {
		return minimumSkill;
	}

	public void setMinimumSkill(String minimumSkill) {
		this.minimumSkill = minimumSkill;
	}

	public boolean isScholarshipAvailable() {
		return scholarshipAvailable;
	}

	public void setScholarshipAvailable(boolean scholarshipAvailable) {
		this.scholarshipAvailable = scholarshipAvailable;
	}

	public String getImage() {
		return image;
	}

	public void setImage(String image) {
		this.image = image;
	}

	public CreateBootcamp getBootcamp() {
		return bootcamp;
	}

	public void setBootcamp(CreateBootcamp bootcamp) {
		this.bootcamp = bootcamp;
	}

    
}

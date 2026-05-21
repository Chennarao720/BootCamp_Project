package org.CLRK.BootCamp.dto;

public class CartResponse {
    private Long courseId;
    private String title;
    private int quantity;
    private double price;
    private String duration;

    public CartResponse(Long courseId, String title, int quantity, double price, String duration) {
        this.courseId = courseId;
        this.title = title;
        this.quantity = quantity;
        this.price = price;
        this.duration = duration;
    }

	public Long getCourseId() {
		return courseId;
	}

	public void setCourseId(Long courseId) {
		this.courseId = courseId;
	}

	public String getTitle() {
		return title;
	}

	public void setTitle(String title) {
		this.title = title;
	}

	public int getQuantity() {
		return quantity;
	}

	public void setQuantity(int quantity) {
		this.quantity = quantity;
	}

	public double getPrice() {
		return price;
	}

	public void setPrice(double price) {
		this.price = price;
	}

	public String getDuration() {
		return duration;
	}

	public void setDuration(String duration) {
		this.duration = duration;
	}

    // getters
}

	
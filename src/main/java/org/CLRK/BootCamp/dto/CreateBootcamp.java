package org.CLRK.BootCamp.dto;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class CreateBootcamp {

	@Id
	 @GeneratedValue(strategy = GenerationType.IDENTITY)
	    private Long id;
	    private String name;
	    private String email;
	    private String description;
	    private String website;
	    private String address;
	    private String  careers;
	    private String photo;
	    @Override
		public String toString() {
			return "CreateBootcamp [id=" + id + ", name=" + name + ", email=" + email + ", description=" + description
					+ ", website=" + website + ", address=" + address + ", careers=" + careers + ", photo=" + photo
					+ "]";
		}
		public Long getId() {
			return id;
		}
		public void setId(Long id) {
			this.id = id;
		}
		public String getName() {
			return name;
		}
		public void setName(String name) {
			this.name = name;
		}
		public String getEmail() {
			return email;
		}
		public void setEmail(String email) {
			this.email = email;
		}
		public String getDescription() {
			return description;
		}
		public void setDescription(String description) {
			this.description = description;
		}
		public String getWebsite() {
			return website;
		}
		public void setWebsite(String website) {
			this.website = website;
		}
		public String getAddress() {
			return address;
		}
		public void setAddress(String address) {
			this.address = address;
		}
		public String getCareers() {
			return careers;
		}
		public void setCareers(String careers) {
			this.careers = careers;
		}
		public String getPhoto() {
			return photo;
		}
		public void setPhoto(String photo) {
			this.photo = photo;
		}
		
}

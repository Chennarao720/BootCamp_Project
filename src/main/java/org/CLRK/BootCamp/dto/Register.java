package org.CLRK.BootCamp.dto;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;

@Entity
public class Register {

	private String name;
	@Id
	private String email;
	private String password;
	private String role;
	private String Avatar_url;
	@Override
	public String toString() {
		return "Register [name=" + name + ", email=" + email + ", password=" + password + ", role=" + role
				+ ", Avatar_url=" + Avatar_url + "]";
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
	public String getPassword() {
		return password;
	}
	public void setPassword(String password) {
		this.password = password;
	}
	public String getRole() {
		return role;
	}
	public void setRole(String role) {
		this.role = role;
	}
	public String getAvatar_url() {
		return Avatar_url;
	}
	public void setAvatar_url(String avatar_url) {
		Avatar_url = avatar_url;
	}
	
}

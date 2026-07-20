package com.hms.entity;

import jakarta.annotation.Nonnull;

public class Specialist {
	
	private int id;
	private String specialistName;
	
	public Specialist() {
		// TODO Auto-generated constructor stub
	}

	public Specialist(@Nonnull int id, @Nonnull String specialistName) {
		this.id = id;
		this.specialistName = specialistName;
	}

	public int getId() {
		return id;
	}

	public void setId(int id) {
		this.id = id;
	}

	public String getSpecialistName() {
		return specialistName;
	}

	public void setSpecialistName(String specialistName) {
		this.specialistName = specialistName;
	}
}
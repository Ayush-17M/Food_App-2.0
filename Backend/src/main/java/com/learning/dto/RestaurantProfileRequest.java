package com.learning.dto;

public record RestaurantProfileRequest(
		String name,
		String cuisine,
		String phone,
		String email,
		String location,
		String radius,
		String description,
		String image,
		String logo,
		String website) {
}

package com.learning.dto;

public record RestaurantProfileResponse(
		Integer id,
		String name,
		String ownerName,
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

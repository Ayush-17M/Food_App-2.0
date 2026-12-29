package com.learning.dto;

public record RestaurantSummaryResponse(
		Integer id,
		String name,
		String cuisine,
		String location,
		String description,
		String image,
		String logo) {
}

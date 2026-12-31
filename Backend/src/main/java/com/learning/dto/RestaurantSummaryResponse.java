package com.learning.dto;

public record RestaurantSummaryResponse(
		Integer id,
		String restaurantName,
		String cuisineType,
		String restAddress,
		String description,
		String coverImageUrl,
		String logoUrl) {
}

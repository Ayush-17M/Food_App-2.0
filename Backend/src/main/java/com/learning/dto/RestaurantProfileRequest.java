package com.learning.dto;

public record RestaurantProfileRequest(
		String restaurantName,
		String cuisineType,
		String mobile,
		String email,
		String restAddress,
		String deliveryRadius,
		String description,
		String coverImageUrl,
		String logoUrl,
		String website) {
}

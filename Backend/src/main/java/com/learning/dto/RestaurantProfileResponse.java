package com.learning.dto;

public record RestaurantProfileResponse(
		Integer id,
		String restaurantName,
		String ownerName,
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

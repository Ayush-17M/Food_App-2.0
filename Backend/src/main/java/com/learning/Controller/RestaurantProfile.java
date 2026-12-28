package com.learning.Controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.learning.Service.Restaurant_Service;
import com.learning.dto.RestaurantPasswordChangeRequest;
import com.learning.dto.RestaurantProfileRequest;
import com.learning.dto.RestaurantProfileResponse;

@RestController
@RequestMapping("/api/restaurant/{restaurantId}")
@CrossOrigin(origins = "http://localhost:5173")
public class RestaurantProfile {

	private final Restaurant_Service restaurantService;

	public RestaurantProfile(Restaurant_Service restaurantService) {
		this.restaurantService = restaurantService;
	}

	@GetMapping("/profile")
	public ResponseEntity<RestaurantProfileResponse> getProfile(@PathVariable Integer restaurantId) {
		return ResponseEntity.ok(restaurantService.getProfile(restaurantId));
	}

	@PutMapping("/profile")
	public ResponseEntity<RestaurantProfileResponse> updateProfile(
			@PathVariable Integer restaurantId,
			@RequestBody RestaurantProfileRequest request) {
		return ResponseEntity.ok(restaurantService.updateProfile(restaurantId, request));
	}

	@PutMapping("/password")
	public ResponseEntity<Void> changePassword(
			@PathVariable Integer restaurantId,
			@RequestBody RestaurantPasswordChangeRequest request) {
		restaurantService.changePassword(restaurantId, request);
		return ResponseEntity.noContent().build();
	}
}

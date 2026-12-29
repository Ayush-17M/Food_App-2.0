package com.learning.Controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.learning.Service.Restaurant_Service;
import com.learning.dto.RestaurantSummaryResponse;

@RestController
@RequestMapping("/api/restaurants")
@CrossOrigin(origins = "http://localhost:5173")
public class RestaurantController {

	private final Restaurant_Service restaurantService;

	public RestaurantController(Restaurant_Service restaurantService) {
		this.restaurantService = restaurantService;
	}

	@GetMapping
	public ResponseEntity<List<RestaurantSummaryResponse>> getRestaurants() {
		return ResponseEntity.ok(restaurantService.getRestaurants());
	}
}

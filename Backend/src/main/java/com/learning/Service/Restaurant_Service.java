package com.learning.Service;

import java.util.List;
import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.learning.Model.Restaurant;
import com.learning.Repository.Restaurant_Repo;
import com.learning.dto.RestaurantPasswordChangeRequest;
import com.learning.dto.RestaurantProfileRequest;
import com.learning.dto.RestaurantProfileResponse;
import com.learning.dto.RestaurantSummaryResponse;

@Service
public class Restaurant_Service {

	private final Restaurant_Repo repository;
	private final PasswordEncoder passwordEncoder;

	public Restaurant_Service(Restaurant_Repo repository, PasswordEncoder passwordEncoder) {
		this.repository = repository;
		this.passwordEncoder = passwordEncoder;
	}
// register restaurant account
	public Restaurant register(Restaurant restaurant) {
		if (restaurant.getRestaurantName() == null || restaurant.getRestaurantName().isBlank()
				|| restaurant.getOwnerName() == null || restaurant.getOwnerName().isBlank()
				|| restaurant.getEmail() == null || restaurant.getEmail().isBlank()
				|| restaurant.getMobile() == null || restaurant.getMobile().isBlank()
				|| restaurant.getRestAddress() == null || restaurant.getRestAddress().isBlank()
				|| restaurant.getPassword() == null || restaurant.getPassword().isBlank()) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "All restaurant registration fields are required");
		}
     // if name and email already exists
		if (repository.findByRestaurantName(restaurant.getRestaurantName()).isPresent()
				|| repository.findByEmail(restaurant.getEmail()).isPresent()) {
			throw new ResponseStatusException(HttpStatus.CONFLICT, "Restaurant name or email already exists");
		}

		restaurant.setPassword(passwordEncoder.encode(restaurant.getPassword()));
		return repository.save(restaurant);
	}
// when owner try to login
	public Optional<Restaurant> authenticate(String restaurantNameOrEmail, String password) {
		Optional<Restaurant> restaurant = repository.findByRestaurantName(restaurantNameOrEmail);
		if (restaurant.isEmpty()) {
			restaurant = repository.findByEmail(restaurantNameOrEmail);
		}
		return restaurant.filter(account -> passwordEncoder.matches(password, account.getPassword()));
	}
// get restaurant profile
	public RestaurantProfileResponse getProfile(Integer restaurantId) {
		Restaurant restaurant = findRestaurant(restaurantId); // find the resturenet
		return toProfileResponse(restaurant);
	}

	public List<RestaurantSummaryResponse> getRestaurants() {
		return repository.findAll().stream()
				.map(restaurant -> new RestaurantSummaryResponse(
						restaurant.getId(),
						restaurant.getRestaurantName(),
						restaurant.getCuisineType(),
						restaurant.getRestAddress(),
						restaurant.getDescription(),
						restaurant.getCoverImageUrl(),
						restaurant.getLogoUrl()))
				.toList();
	}
// update restaurnat profile
	public RestaurantProfileResponse updateProfile(Integer restaurantId, RestaurantProfileRequest request) {
		if (request.restaurantName() == null || request.restaurantName().isBlank()
				|| request.restAddress() == null || request.restAddress().isBlank()
				|| request.email() == null || request.email().isBlank()
				|| request.mobile() == null || request.mobile().isBlank()) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Restaurant name, address, email, and phone are required");
		}

		Restaurant restaurant = findRestaurant(restaurantId);
		repository.findByRestaurantName(request.restaurantName())
				.filter(existing -> !existing.getId().equals(restaurantId))
				.ifPresent(existing -> {
					throw new ResponseStatusException(HttpStatus.CONFLICT, "Restaurant name already exists");
				});
		repository.findByEmail(request.email())
				.filter(existing -> !existing.getId().equals(restaurantId))
				.ifPresent(existing -> {
					throw new ResponseStatusException(HttpStatus.CONFLICT, "Email already exists");
				});

		restaurant.setRestaurantName(request.restaurantName());
		restaurant.setCuisineType(request.cuisineType());
		restaurant.setMobile(request.mobile());
		restaurant.setEmail(request.email());
		restaurant.setRestAddress(request.restAddress());
		restaurant.setDeliveryRadius(request.deliveryRadius());
		restaurant.setDescription(request.description());
		restaurant.setCoverImageUrl(request.coverImageUrl());
		restaurant.setLogoUrl(request.logoUrl());
		restaurant.setWebsite(request.website());
		return toProfileResponse(repository.save(restaurant));
	}
// change password
	public void changePassword(Integer restaurantId, RestaurantPasswordChangeRequest request) {
		if (request.currentPassword() == null || request.currentPassword().isBlank()
				|| request.newPassword() == null || request.newPassword().isBlank()) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Current and new passwords are required");
		}
		if (request.newPassword().length() < 8) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "New password must be at least 8 characters");
		}

		Restaurant restaurant = findRestaurant(restaurantId);

		// if database password and current password not match
		if (!passwordEncoder.matches(request.currentPassword(), restaurant.getPassword())) { 
			throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Current password is incorrect");
		}

		restaurant.setPassword(passwordEncoder.encode(request.newPassword()));
		repository.save(restaurant);
	}

	private Restaurant findRestaurant(Integer restaurantId) {
		return repository.findById(restaurantId)
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Restaurant not found"));
	}

	private RestaurantProfileResponse toProfileResponse(Restaurant restaurant) {
		return new RestaurantProfileResponse(
				restaurant.getId(),
				restaurant.getRestaurantName(),
				restaurant.getOwnerName(),
				restaurant.getCuisineType(),
				restaurant.getMobile(),
				restaurant.getEmail(),
				restaurant.getRestAddress(),
				restaurant.getDeliveryRadius(),
				restaurant.getDescription(),
				restaurant.getCoverImageUrl(),
				restaurant.getLogoUrl(),
				restaurant.getWebsite());
	}
}

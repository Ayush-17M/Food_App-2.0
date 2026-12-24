package com.learning.Service;

import java.util.Optional;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.learning.Model.Restaurant;
import com.learning.Repository.Restaurant_Repo;

@Service
public class RestaurantService {

	private final Restaurant_Repo repository;
	private final PasswordEncoder passwordEncoder;

	public RestaurantService(Restaurant_Repo repository, PasswordEncoder passwordEncoder) {
		this.repository = repository;
		this.passwordEncoder = passwordEncoder;
	}

	public Restaurant register(Restaurant restaurant) {
		if (repository.findByRestName(restaurant.getRestName()).isPresent()
				|| repository.findByEmail(restaurant.getEmail()).isPresent()) {
			throw new IllegalArgumentException("Restaurant name or email already exists");
		}

		restaurant.setPassword(passwordEncoder.encode(restaurant.getPassword()));
		return repository.save(restaurant);
	}

	public Optional<Restaurant> authenticate(String restaurantNameOrEmail, String password) {
		Optional<Restaurant> restaurant = repository.findByRestName(restaurantNameOrEmail);
		if (restaurant.isEmpty()) {
			restaurant = repository.findByEmail(restaurantNameOrEmail);
		}
		return restaurant.filter(account -> passwordEncoder.matches(password, account.getPassword()));
	}
}

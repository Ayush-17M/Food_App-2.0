package com.learning.Controller;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.learning.Model.Restaurant;
import com.learning.Model.User_Login;
import com.learning.Service.Restaurant_Service;
import com.learning.Service.UserService;
import com.learning.dto.LoginRequest;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

	private final UserService userService;
	private final Restaurant_Service restaurantService;

	public AuthController(UserService userService, Restaurant_Service restaurantService) {
		this.userService = userService;
		this.restaurantService = restaurantService;
	}
	
// create user and restaurant account
	@PostMapping("/register/user")
	public ResponseEntity<Map<String, Object>> register(@RequestBody User_Login user) {
		User_Login saved = userService.register(user);
		return ResponseEntity.ok(Map.of(
				"message", "Registration successful",
				"user", Map.of("username", saved.getUsername())));
	}

	@PostMapping("/register/restaurant")
	public ResponseEntity<Map<String, Object>> registerRestaurant(@RequestBody Restaurant restaurant) {
		Restaurant saved = restaurantService.register(restaurant);
		return ResponseEntity.ok(Map.of(
				"message", "Registration successful",
				"restaurant", Map.of("restName", saved.getRestaurantName())));
	}

	@PostMapping("/login")
	public ResponseEntity<Map<String, Object>> login(@RequestBody LoginRequest request) {
		// form blank 
		if (request.accountType() == null || request.usernameOrEmail() == null
				|| request.usernameOrEmail().isBlank() || request.password() == null
				|| request.password().isBlank()) {
			return ResponseEntity.badRequest().body(Map.of(
					"message", "Account type, username or email, and password are required"));
		}

		// check accountType is USER
		if (request.accountType() == LoginRequest.AccountType.USER) {
			return userService.authenticate(request.usernameOrEmail(), request.password())
					.map(user -> loginSuccess( // call loginSuccess
							user.getId(),
							user.getUsername(),
							user.getEmail(),
							LoginRequest.AccountType.USER))
					.orElseGet(this::invalidCredentials); // login fail call invalidCredentials
		}

		// if Restaurent
		return restaurantService.authenticate(request.usernameOrEmail(), request.password())
				.map(restaurant -> loginSuccess(
						restaurant.getId(),
						restaurant.getRestaurantName(),
						restaurant.getEmail(),
						LoginRequest.AccountType.RESTAURANT))
				.orElseGet(this::invalidCredentials);
	}

	private ResponseEntity<Map<String, Object>> loginSuccess(
			Integer id, String name, String email, LoginRequest.AccountType accountType) {
		return ResponseEntity.ok(Map.of(
				"message", "Login successful",
				"account", Map.of(
						"id", id,
						"name", name,
						"email", email,
						"accountType", accountType.name())));
	}

	private ResponseEntity<Map<String, Object>> invalidCredentials() {
		return ResponseEntity.status(401).body(Map.of("message", "Invalid credentials"));
	}
}

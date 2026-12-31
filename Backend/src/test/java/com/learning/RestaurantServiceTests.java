package com.learning;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import java.util.Optional;
import java.util.List;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.server.ResponseStatusException;

import com.learning.Model.Restaurant;
import com.learning.Repository.Restaurant_Repo;
import com.learning.Service.Restaurant_Service;
import com.learning.dto.RestaurantPasswordChangeRequest;
import com.learning.dto.RestaurantProfileRequest;
import com.learning.dto.RestaurantProfileResponse;
import com.learning.dto.RestaurantSummaryResponse;

@ExtendWith(MockitoExtension.class)
class RestaurantServiceTests {

	@Mock
	private Restaurant_Repo repository;

	@Mock
	private PasswordEncoder passwordEncoder;

	@InjectMocks
	private Restaurant_Service restaurantService;

	@Test
	void registrationStoresTheEncodedPasswordOnTheRestaurantEntity() {
		Restaurant restaurant = restaurant();
		when(repository.findByRestaurantName("Forkline")).thenReturn(Optional.empty());
		when(repository.findByEmail("owner@example.com")).thenReturn(Optional.empty());
		when(passwordEncoder.encode("secret")).thenReturn("encoded-secret");
		when(repository.save(any(Restaurant.class))).thenAnswer(invocation -> invocation.getArgument(0));

		Restaurant saved = restaurantService.register(restaurant);

		assertEquals("encoded-secret", saved.getPassword());
	}

	@Test
	void loginAuthenticatesRestaurantByEmail() {
		Restaurant restaurant = restaurant();
		restaurant.setPassword("encoded-secret");
		when(repository.findByEmail("owner@example.com")).thenReturn(Optional.of(restaurant));
		when(passwordEncoder.matches("secret", "encoded-secret")).thenReturn(true);

		assertNotNull(restaurantService.authenticate("owner@example.com", "secret").orElseThrow());
		verify(passwordEncoder).matches("secret", "encoded-secret");
	}

	@Test
	void restaurantListingReturnsProfileDataWithoutCredentials() {
		Restaurant restaurant = restaurant();
		restaurant.setId(7);
		restaurant.setPassword("encoded-secret");
		when(repository.findAll()).thenReturn(List.of(restaurant));

		List<RestaurantSummaryResponse> profiles = restaurantService.getRestaurants();

		assertEquals(1, profiles.size());
		assertEquals(7, profiles.get(0).id());
		assertEquals("Forkline", profiles.get(0).restaurantName());
		assertEquals("12 Main Street", profiles.get(0).restAddress());
	}

	@Test
	void profileUpdateChangesEditableFieldsWithoutReturningOrChangingPassword() {
		Restaurant restaurant = restaurant();
		restaurant.setId(7);
		restaurant.setPassword("encoded-secret");
		when(repository.findById(7)).thenReturn(Optional.of(restaurant));
		when(repository.findByRestaurantName("Forkline Updated")).thenReturn(Optional.empty());
		when(repository.findByEmail("new-owner@example.com")).thenReturn(Optional.empty());
		when(repository.save(restaurant)).thenReturn(restaurant);
		RestaurantProfileRequest request = new RestaurantProfileRequest(
				"Forkline Updated", "Indian", "+91 98765 43210", "new-owner@example.com",
				"12 Main Street", "8", "Fresh food", null, null, null);

		RestaurantProfileResponse profile = restaurantService.updateProfile(7, request);

		assertEquals("Forkline Updated", profile.restaurantName());
		assertEquals("new-owner@example.com", profile.email());
		assertEquals("encoded-secret", restaurant.getPassword());
	}

	@Test
	void passwordChangeRequiresTheCurrentPasswordAndStoresAnEncodedPassword() {
		Restaurant restaurant = restaurant();
		restaurant.setId(7);
		restaurant.setPassword("encoded-secret");
		when(repository.findById(7)).thenReturn(Optional.of(restaurant));
		when(passwordEncoder.matches("secret", "encoded-secret")).thenReturn(true);
		when(passwordEncoder.encode("new-secret")).thenReturn("new-encoded-secret");
		when(repository.save(restaurant)).thenReturn(restaurant);

		restaurantService.changePassword(7, new RestaurantPasswordChangeRequest("secret", "new-secret"));

		assertEquals("new-encoded-secret", restaurant.getPassword());
		verify(passwordEncoder).matches("secret", "encoded-secret");
	}

	@Test
	void passwordChangeRejectsAnIncorrectCurrentPassword() {
		Restaurant restaurant = restaurant();
		restaurant.setId(7);
		restaurant.setPassword("encoded-secret");
		when(repository.findById(7)).thenReturn(Optional.of(restaurant));
		when(passwordEncoder.matches("wrong-secret", "encoded-secret")).thenReturn(false);

		assertThrows(ResponseStatusException.class, () -> restaurantService.changePassword(
				7, new RestaurantPasswordChangeRequest("wrong-secret", "new-secret")));

		verify(repository, never()).save(any(Restaurant.class));
	}

	private Restaurant restaurant() {
		Restaurant restaurant = new Restaurant();
		restaurant.setRestaurantName("Forkline");
		restaurant.setOwnerName("Owner");
		restaurant.setEmail("owner@example.com");
		restaurant.setMobile("+91 98765 43210");
		restaurant.setRestAddress("12 Main Street");
		restaurant.setPassword("secret");
		return restaurant;
	}
}

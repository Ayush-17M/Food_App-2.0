package com.learning.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.learning.Model.Restaurant;
import java.util.Optional;


@Repository
public interface Restaurant_Repo extends JpaRepository<Restaurant, Integer> {
    Optional<Restaurant> findByRestaurantName(String restaurantName);
    Optional<Restaurant> findByEmail(String email);
}

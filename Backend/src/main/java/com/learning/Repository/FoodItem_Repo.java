package com.learning.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.learning.Model.FoodItems;
import java.util.List;

@Repository
public interface FoodItem_Repo extends JpaRepository<FoodItems, Integer> {
	List<FoodItems> findByRestaurantId(Integer restaurantId);
}

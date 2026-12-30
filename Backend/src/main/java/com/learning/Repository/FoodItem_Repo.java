package com.learning.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.learning.Model.Food_Items;
import java.util.List;

@Repository
public interface FoodItem_Repo extends JpaRepository<Food_Items, Integer> {
	List<Food_Items> findByRestaurantId(Integer restaurantId);
}

package com.learning.Service;

import java.util.List;
import java.util.Objects;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.learning.Model.FoodItems;
import com.learning.Repository.FoodItem_Repo;

@Service
public class FoodItem_Service {

	@Autowired
	private FoodItem_Repo repo;

	public FoodItems addFood(FoodItems food) {
		return repo.save(food);
	}

	public boolean deleteFood(int id, Integer restaurantId) {
		return repo.findById(id)
				.filter(food -> Objects.equals(food.getRestaurantId(), restaurantId))
				.map(food -> {
					repo.delete(food);
					return true;
				})
				.orElse(false);
	}

	public FoodItems update(int id, Integer restaurantId, FoodItems updates) {
		return repo.findById(id)
				.filter(food -> Objects.equals(food.getRestaurantId(), restaurantId))
				.map(food -> {
					food.setFoodName(updates.getFoodName());
					food.setDescription(updates.getDescription());
					food.setPrice(updates.getPrice());
					food.setCategory(updates.getCategory());
					food.setImageUrl(updates.getImageUrl());
					food.setAvailable(updates.isAvailable());
					food.setVeg(updates.isVeg());
					return repo.save(food);
				})
				.orElse(null);
	}

	public List<FoodItems> getList(){
		return repo.findAll();
	}

	public FoodItems getFood(int id) {
		return repo.findById(id).orElse(null);
	}

	public List<FoodItems> getRestaurantFoods(Integer restaurantId) {
		return repo.findByRestaurantId(restaurantId);
	}
}

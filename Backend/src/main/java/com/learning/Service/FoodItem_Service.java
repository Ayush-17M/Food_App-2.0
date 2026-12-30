package com.learning.Service;

import java.util.List;
import java.util.Objects;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.learning.Model.Food_Items;
import com.learning.Repository.FoodItem_Repo;

@Service
public class FoodItem_Service {

	@Autowired
	private FoodItem_Repo repo;

	public Food_Items addFood(Food_Items food) {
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

	public Food_Items update(int id, Integer restaurantId, Food_Items updates) {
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

	public List<Food_Items> getList(){
		return repo.findAll();
	}

	public Food_Items getFood(int id) {
		return repo.findById(id).orElse(null);
	}

	public List<Food_Items> getRestaurantFoods(Integer restaurantId) {
		return repo.findByRestaurantId(restaurantId);
	}
}

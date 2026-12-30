package com.learning.Controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.learning.Model.Food_Items;
import com.learning.Service.FoodItem_Service;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = {"http://localhost:5173"})
public class FoodItem_Cont {

	private final FoodItem_Service service;

	public FoodItem_Cont(FoodItem_Service service) {
		this.service = service;
	}
	
	@GetMapping("/foods")
	public ResponseEntity<List<Food_Items>> getAllFoods(){
		return ResponseEntity.ok(service.getList());
	}

	@GetMapping("/restaurant/{restaurantId}/foods")
	public ResponseEntity<List<Food_Items>> getRestaurantFoods(@PathVariable Integer restaurantId) {
		return ResponseEntity.ok(service.getRestaurantFoods(restaurantId));
	}
	
	@GetMapping("/food/{id}")
	public ResponseEntity<Food_Items> getFoodById(@PathVariable int id) {
		Food_Items food = service.getFood(id);
		
		 return (food != null)
		            ? ResponseEntity.ok(food)
		            : ResponseEntity.notFound().build();
	}
	
	@PostMapping("/restaurant/{restaurantId}/foods")
	public ResponseEntity<Food_Items> addFood(
			@PathVariable Integer restaurantId,
			@RequestBody Food_Items food) {
		food.setRestaurantId(restaurantId);
		return ResponseEntity.status(HttpStatus.CREATED).body(service.addFood(food));
	}
	
	@PutMapping("/restaurant/{restaurantId}/foods/{id}")
	public ResponseEntity<Food_Items> updateFood(
			@PathVariable Integer restaurantId,
			@PathVariable int id,
			@RequestBody Food_Items food) {
		Food_Items updated = service.update(id, restaurantId, food);
		return updated == null ? ResponseEntity.notFound().build() : ResponseEntity.ok(updated);
	}
	
	@DeleteMapping("/restaurant/{restaurantId}/foods/{id}")
	public ResponseEntity<Void> deleteFood(
			@PathVariable Integer restaurantId,
			@PathVariable int id) {
		return service.deleteFood(id, restaurantId)
				? ResponseEntity.noContent().build()
				: ResponseEntity.notFound().build();
	}
}

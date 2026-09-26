package com.learning.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;

import com.learning.Model.FoodItems;
import com.learning.Service.FoodItem_Service;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = {"http://localhost:5173"})
public class FoodItem_Cont {
	
	@Autowired
	private FoodItem_Service service;	
	
	@GetMapping("/foods")
	public ResponseEntity<List<FoodItems>> getAllFoods(){
		return ResponseEntity.ok(service.getList());
	}
	
	@GetMapping("/food/{id}")
	public ResponseEntity<FoodItems> getFoodById(@PathVariable int id) {
		FoodItems food = service.getFood(id);
		
		 return (food != null)
		            ? ResponseEntity.ok(food)
		            : ResponseEntity.notFound().build();
	}
	
	@PostMapping("/food")
	public ResponseEntity<?>  PostFood(@RequestPart("food") FoodItems food){
		try {
			FoodItems newFood = service.addFood(food);
			return new ResponseEntity<>(newFood, HttpStatus.CREATED);
		}
		catch (Exception e) {
			e.printStackTrace();
			return new ResponseEntity<>(e.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);
		}
		
	}
	
	@PutMapping("/food/{id}")
	public ResponseEntity<?> updateFood(@PathVariable int id, @RequestPart("food") FoodItems food){
		FoodItems updateFood = service.update(id, food);
		
		return new ResponseEntity<>(updateFood, HttpStatus.OK);
	}
	
	@DeleteMapping("/food/{id}")
	public ResponseEntity<String> deleteFood(@PathVariable int id){
		FoodItems findFood = service.getFood(id);
		
		if(findFood != null) {
			service.deleteFood(id);
			return new ResponseEntity<>("Product Delete", HttpStatus.OK);
		}else {
			return new ResponseEntity<>("Product not found", HttpStatus.NOT_FOUND);
		}
	}
}

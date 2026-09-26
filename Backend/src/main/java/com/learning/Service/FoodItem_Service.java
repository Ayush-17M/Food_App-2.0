package com.learning.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.learning.Model.FoodItems;
import com.learning.Repository.FoodItem_Repo;

@Service
public class FoodItem_Service {
	
	@Autowired
	private FoodItem_Repo repo;
	
	public List<FoodItems> getList(){
		return repo.findAll();
	}
	
	public FoodItems getFood(int id) {
		return repo.findById(id).orElse(null);
	}

	public FoodItems addFood(FoodItems food) {
		return repo.save(food);
	}

	public void deleteFood(int id) {
		repo.deleteById(id);
		return;
	}

	public FoodItems update(int id, FoodItems food) {
		
		return repo.save(food);
	}

}

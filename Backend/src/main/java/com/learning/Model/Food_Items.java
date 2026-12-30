package com.learning.Model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;

@Entity
@Table(name = "food_items")
@Data
public class Food_Items {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Integer id;

	@Column(nullable = false)
	private String foodName;

	@Column(nullable = false)
	private String description;

	@Column(nullable = false)
	private int price;

	@Column(nullable = false)
	private String category;

	@Column(name = "image_url", columnDefinition = "LONGTEXT")
	private String imageUrl;

	@Column(name = "is_available", nullable = false)
	private boolean available = true;

	@Column(nullable = false)
	private boolean veg = true;
	
//	@Lob
//	private byte[] imageData;

	@Column(nullable = false)
	private Integer restaurantId;
}

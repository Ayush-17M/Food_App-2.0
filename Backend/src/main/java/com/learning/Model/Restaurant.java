package com.learning.Model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;

@Entity
@Table(name = "Restaurant")
@Data
public class Restaurant {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(columnDefinition = "LONGTEXT")
    private String logoUrl;

    @Column(columnDefinition = "LONGTEXT")
    private String coverImageUrl;

    @Column(nullable = false, unique = true)
    private String restaurantName;

    @Column(nullable = false)
    private String ownerName;

    private String cuisineType;

    @Column(nullable = false)
    private String mobile;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(nullable = false)
    private String restAddress;

    @Column(nullable = false)
    private String password;

    private String deliveryRadius;

    @Column(columnDefinition = "TEXT")
    private String description;

    private String website;
}

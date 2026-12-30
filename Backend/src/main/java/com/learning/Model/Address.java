package com.learning.Model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;

@Entity
@Table(name = "user_address")
@Data
public class Address {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private Integer userId;

    @Column(length = 40)
    private String label;

    @Column(length = 500, nullable = false)
    private String fullAddress;
    private String city;
    private String pincode;
    private Double latitude;
    private Double longitude;
    private Boolean isDefault = false;

}

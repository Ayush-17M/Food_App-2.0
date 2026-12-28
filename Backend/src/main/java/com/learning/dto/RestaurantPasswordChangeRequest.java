package com.learning.dto;

public record RestaurantPasswordChangeRequest(String currentPassword, String newPassword) {
    
}

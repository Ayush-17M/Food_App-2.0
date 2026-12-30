package com.learning.dto;

public record AddressRequest(
    Integer userId,
    String label,
    String fullAddress,
    String city,
    String pincode,
    Double latitude,
    Double longitude,
    Boolean isDefault
) {
    
}

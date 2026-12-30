package com.learning.Service;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.learning.Model.Address;
import com.learning.Repository.Address_Repo;
import com.learning.dto.AddressRequest;
import com.learning.dto.AddressResponse;

@Service
public class AddressService {

    private final Address_Repo addressRepository;

    public AddressService(Address_Repo addressRepository) {
        this.addressRepository = addressRepository;
    }

    public AddressResponse saveAddress(AddressRequest request) {
        if (request.userId() == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "User ID is required");
        }
        if (request.label() == null || request.label().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Address label is required");
        }
        if (request.label().trim().length() > 40) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Address label must be 40 characters or fewer");
        }
        if (request.fullAddress() == null || request.fullAddress().isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Full address is required");
        }
        if (request.fullAddress().trim().length() > 500) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Full address must be 500 characters or fewer");
        }
        if ((request.latitude() == null) != (request.longitude() == null)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Latitude and longitude must be provided together");
        }

        Address address = new Address();
        address.setUserId(request.userId());
        address.setLabel(request.label().trim());
        address.setFullAddress(request.fullAddress().trim());
        address.setCity(request.city());
        address.setPincode(request.pincode());
        address.setLatitude(request.latitude());
        address.setLongitude(request.longitude());
        address.setIsDefault(Boolean.TRUE.equals(request.isDefault()));
        return toResponse(addressRepository.save(address));
    }

    public List<AddressResponse> getAddressesByUserId(Integer userId) {
        return addressRepository.findByUserId(userId).stream()
                .map(this::toResponse)
                .toList();
    }

    public AddressResponse getAddressById(Integer id) {
        return addressRepository.findById(id)
                .map(this::toResponse)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Address not found"));
    }

    public void deleteAddress(Integer userId, Integer id) {
        Address address = addressRepository.findByIdAndUserId(id, userId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Address not found"));
        addressRepository.delete(address);
    }

    private AddressResponse toResponse(Address address) {
        return new AddressResponse(
                address.getId(),
                address.getUserId(),
                address.getLabel(),
                address.getFullAddress(),
                address.getCity(),
                address.getPincode(),
                address.getLatitude(),
                address.getLongitude(),
                address.getIsDefault());
    }
}

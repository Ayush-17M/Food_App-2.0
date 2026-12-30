package com.learning.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.learning.Model.Address;
import java.util.List;
import java.util.Optional;


@Repository
public interface Address_Repo extends JpaRepository<Address, Integer> {
    // Get all addresses for a customer
    List<Address> findByUserId(Integer userId);

    // Find a address belonging to a particular customer
    Optional<Address> findByIdAndUserId(Integer id, Integer userId);
}

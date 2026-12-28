package com.learning.Repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.learning.Model.User_Login;

@Repository
public interface User_Repo extends JpaRepository<User_Login, Integer> {
	Optional<User_Login> findByUsername(String username);
	Optional<User_Login> findByEmail(String email);
}

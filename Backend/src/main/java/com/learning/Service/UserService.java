package com.learning.Service;

import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.learning.Model.User_Login;
import com.learning.Repository.User_Repo;

@Service
public class UserService {

	private final User_Repo repository;
	private final PasswordEncoder passwordEncoder;

	public UserService(User_Repo repository, PasswordEncoder passwordEncoder) {
		this.repository = repository;
		this.passwordEncoder = passwordEncoder;
	}

	public User_Login register(User_Login user) {
		if (repository.findByUsername(user.getUsername()).isPresent()
				|| repository.findByEmail(user.getEmail()).isPresent()) {
			throw new IllegalArgumentException("Username or email already exists");
		}

		user.setPassword(passwordEncoder.encode(user.getPassword()));
		return repository.save(user);
	}

	public Optional<User_Login> authenticate(String usernameOrEmail, String password) {
		Optional<User_Login> user = repository.findByUsername(usernameOrEmail);
		if (user.isEmpty()) {
			user = repository.findByEmail(usernameOrEmail);
		}
		return user.filter(account -> passwordEncoder.matches(password, account.getPassword()));
	}

	public void updateProfileImage(Integer userId, String image) {
		User_Login user = repository.findById(userId)
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
		user.setProfileImageUrl(image);
		repository.save(user);
	}
}

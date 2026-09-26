package com.learning.Service;

import java.util.Locale;

import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
// import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.learning.Model.Users;
import com.learning.Repository.Users_Repo;

@Service
public class Users_Service implements UserDetailsService {

	@Autowired
	private Users_Repo repo;

//	@Autowired
//	private PasswordEncoder passwordEncoder;

	public Users register(Users user) {
		if (repo.findByUsername(user.getUsername()).isPresent() || repo.findByEmail(user.getEmail()).isPresent()) {
			throw new IllegalArgumentException("Username or email already exists");
		}

//		user.setPassword(passwordEncoder.encode(user.getPassword()));
		if (user.getRole() == null || user.getRole().isBlank()) {
			user.setRole("CUSTOMER");
		}
		user.setRole(user.getRole().toUpperCase(Locale.ROOT));
		return repo.save(user);
	}

	public Users authenticate(String usernameOrEmail, String password) {
		Users user = repo.findByUsername(usernameOrEmail).orElse(null);
		if (user == null) {
			user = repo.findByEmail(usernameOrEmail).orElse(null);
		}

//		if (user == null || !passwordEncoder.matches(password, user.getPassword())) {
//			throw new BadCredentialsException("Invalid username or password");
//		}
		return user;
	}

	@Override
	public UserDetails loadUserByUsername(String usernameOrEmail) throws UsernameNotFoundException {
		Users user = repo.findByUsername(usernameOrEmail).orElse(null);
		if (user == null) {
			user = repo.findByEmail(usernameOrEmail).orElse(null);
		}
		if (user == null) {
			throw new UsernameNotFoundException("User not found");
		}

		String role = (user.getRole() == null || user.getRole().isBlank()) ? "CUSTOMER" : user.getRole();
		return User.withUsername(user.getUsername())
				.password(user.getPassword())
				.authorities("ROLE_" + role.toUpperCase(Locale.ROOT))
				.build();
	}
}

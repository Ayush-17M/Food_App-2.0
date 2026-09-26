package com.learning.Controller;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.learning.Model.Users;
import com.learning.Service.Users_Service;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class Users_Cont {

	@Autowired
	private Users_Service servic;

	@Autowired
	private AuthenticationManager authenticationManager;

	@PostMapping("/register")
	public ResponseEntity<Map<String, Object>> register(@RequestBody Users user) {
		Users saved = servic.register(user);
		return ResponseEntity.ok(Map.of(
				"message", "Registration successful",
				"user", Map.of("username", saved.getUsername(), "role", saved.getRole())));
	}

	@PostMapping("/login")
	public ResponseEntity<Map<String, Object>> login(@RequestBody Map<String, String> loginRequest) {
		String usernameOrEmail = loginRequest.get("usernameOrEmail");
		String password = loginRequest.get("password");

		Authentication authentication = authenticationManager.authenticate(
				new UsernamePasswordAuthenticationToken(usernameOrEmail, password));

		if (!authentication.isAuthenticated()) {
			return ResponseEntity.status(401).body(Map.of("message", "Invalid credentials"));
		}

		Users user = servic.authenticate(usernameOrEmail, password);
		return ResponseEntity.ok(Map.of(
				"message", "Login successful",
				"user", Map.of("username", user.getUsername(), "role", user.getRole())));
	}
}

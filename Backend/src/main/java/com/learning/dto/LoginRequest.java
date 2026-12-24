package com.learning.dto;

public record LoginRequest(AccountType accountType, String usernameOrEmail, String password) {
	public enum AccountType {
		USER,
		RESTAURANT
	}
}

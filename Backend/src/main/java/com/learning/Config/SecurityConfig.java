package com.learning.Config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

	@Bean
	public PasswordEncoder passwordEncoder() {
		return new BCryptPasswordEncoder();
	}

	@Bean
	public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
//		 http.csrf(csrf -> csrf.disable())
//			.authorizeHttpRequests(auth -> auth
//					.requestMatchers("/","/home","/register").permitAll()
//					.anyRequest().authenticated())
//			.formLogin(form -> form
//					.loginPage("/login")           // Your custom login page
//					.loginProcessingUrl("/login")  // URL that processes the login
//					.defaultSuccessUrl("/", true)  // Redirect after successful login
//					.permitAll()
//			)
//			.logout(logout -> logout
//					.logoutSuccessUrl("/")
//					.permitAll()
//			);
//		 
//		 return http.build();

		http
        .csrf(csrf -> csrf.disable())
        .authorizeHttpRequests(auth -> auth
            .anyRequest().permitAll()
        )
        .formLogin(form -> form.disable())
        .httpBasic(httpBasic -> httpBasic.disable());

    return http.build();
	}

}

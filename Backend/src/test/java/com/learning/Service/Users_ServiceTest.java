package com.learning.Service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.TestPropertySource;

import com.learning.Model.Users;
import com.learning.Repository.Users_Repo;

@SpringBootTest
@TestPropertySource(properties = {
    "spring.datasource.url=jdbc:h2:mem:foodapp-test;DB_CLOSE_DELAY=-1;MODE=MySQL",
    "spring.datasource.driverClassName=org.h2.Driver",
    "spring.jpa.hibernate.ddl-auto=create-drop",
    "spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.H2Dialect"
})
class Users_ServiceTest {

    @Autowired
    private Users_Service usersService;

    @Autowired
    private Users_Repo usersRepo;

    @Test
    void registerShouldPersistUserAndHashPassword() {
        Users user = new Users();
        user.setUsername("alice");
        user.setEmail("alice@example.com");
        user.setPassword("secret123");
        user.setMobile("9999999999");
        user.setRole("CUSTOMER");

        Users saved = usersService.register(user);

        assertNotNull(saved.getId());
        assertEquals("alice", saved.getUsername());
        assertNotEquals("secret123", saved.getPassword());
        assertTrue(saved.getPassword().startsWith("$2"));
        assertNotNull(usersRepo.findByUsername("alice"));
    }
}

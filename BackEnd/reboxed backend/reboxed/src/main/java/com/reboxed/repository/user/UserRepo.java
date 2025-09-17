package com.reboxed.repository.user;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.reboxed.entity.User;

@Repository
public interface UserRepo extends JpaRepository<User, Long> {

	<T extends User> T save(User entity);

	@Query("SELECT u FROM User u WHERE u.email=:detail OR u.phoneNo=:detail")
	Optional<User> findUserByIdOrPhone(@Param("detail") String detail);

	boolean existsByEmail(String email);

}

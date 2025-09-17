package com.reboxed.service.admin.impl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.reboxed.dto.user.UserRequestDto;
import com.reboxed.dto.user.UserResponseDto;
import com.reboxed.entity.Role;
import com.reboxed.entity.User;
import com.reboxed.mapper.UserMapper;
import com.reboxed.repository.user.UserRepo;
import com.reboxed.service.admin.AdminService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AdminServiceImpl implements AdminService {

	private final UserRepo ur;
	private final UserMapper um;
	private final PasswordEncoder pe;

	public List<UserResponseDto> getAllUser(String username) {
		return ur.findAll().stream()
				.filter(user -> !user.getEmail().equals(username) && !user.getPhoneNo().equals(username)).map(um::toDto)
				.collect(Collectors.toList());
	}

	@Override
	public UserResponseDto addAdminUser(UserRequestDto user) {
		user.setRole(Role.ADMIN);
		user.setPassword(pe.encode(user.getPassword()));
		User u = um.toEntity(user);
		return um.toDto(ur.save(u));
	}

}

package com.reboxed.mapper;

import org.springframework.stereotype.Component;

import com.reboxed.dto.user.UserRequestDto;
import com.reboxed.dto.user.UserResponseDto;
import com.reboxed.entity.User;

@Component
public class UserMapper {

	public User toEntity(UserRequestDto dto) {
		return User.builder().username(dto.getUsername()).email(dto.getEmail()).password(dto.getPassword())
				.phoneNo(dto.getPhoneNo()).address(dto.getAddress()).role(dto.getRole()).build();
	}

	public UserResponseDto toDto(User entity) {
		return UserResponseDto.builder().username(entity.getUsername()).email(entity.getEmail())
				.phoneNo(entity.getPhoneNo()).role(entity.getRole()).build();
	}
}

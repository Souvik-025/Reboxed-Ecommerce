package com.reboxed.service.admin;

import java.util.List;

import com.reboxed.dto.user.UserRequestDto;
import com.reboxed.dto.user.UserResponseDto;

public interface AdminService {

	public List<UserResponseDto> getAllUser(String username);
	
	public UserResponseDto addAdminUser(UserRequestDto user);
}

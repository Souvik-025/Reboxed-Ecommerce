package com.reboxed.service.user;

import com.reboxed.dto.user.UserRequestDto;
import com.reboxed.entity.User;

public interface UserService {

	public User saveUser(UserRequestDto dto);
	
	public String login(String username, String password);
	
	public User getCurrentUser();
	
	public String updateUserDetails(UserRequestDto user);
	
	public String resetPassword(String oldPassword, String newPassword);
}

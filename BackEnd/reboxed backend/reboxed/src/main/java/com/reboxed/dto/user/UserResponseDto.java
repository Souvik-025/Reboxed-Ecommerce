package com.reboxed.dto.user;

import org.springframework.stereotype.Component;

import com.reboxed.entity.Role;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Component
@AllArgsConstructor
@NoArgsConstructor
@Data
@Builder
public class UserResponseDto {

	private String username;
    private String email;
    private String phoneNo;
    private Role role;
}

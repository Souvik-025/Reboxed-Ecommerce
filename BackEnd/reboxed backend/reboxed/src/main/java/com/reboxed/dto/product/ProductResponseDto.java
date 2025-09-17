package com.reboxed.dto.product;

import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class ProductResponseDto {

	private String title;
    private String description;
    private Double price;

    private String username;
    
    private List<String> images;
    
}

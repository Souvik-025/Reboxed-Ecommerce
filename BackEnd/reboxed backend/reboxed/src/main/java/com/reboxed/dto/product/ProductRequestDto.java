package com.reboxed.dto.product;

import java.util.List;

import com.reboxed.entity.ProductCategory;
import com.reboxed.entity.ProductImageDetail;
import com.reboxed.entity.User;

import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductRequestDto {

	@Pattern(regexp = "^[A-Za-z0-9 ]*$", message = "Enter valid title")
	@NotNull
	private String title;
	
	@NotNull
    private String description;
    
    @NotNull
    private Double price;
    
    @Enumerated(EnumType.STRING)
    private ProductCategory productCategory;
    
    private Boolean isSold;
    
    private User user;
    
    private List<ProductImageDetail> productImg;
}

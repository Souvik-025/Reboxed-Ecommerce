package com.reboxed.mapper;

import org.springframework.stereotype.Component;

import com.reboxed.dto.product.ProductRequestDto;
import com.reboxed.entity.Product;

@Component
public class ProductMapper {
	
	public final Product toEntity(ProductRequestDto productDto)
	{
		return Product.builder().title(productDto.getTitle()).description(productDto.getDescription())
								.price(productDto.getPrice()).isSold(productDto.getIsSold())
								.productCategory(productDto.getProductCategory()).user(productDto.getUser())
								.productImg(productDto.getProductImg()).build();
	}

}

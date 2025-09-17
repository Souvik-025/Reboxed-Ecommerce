package com.reboxed.repository.product;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.reboxed.entity.ProductImageDetail;

@Repository
public interface ProductImgRepo extends JpaRepository<ProductImageDetail, Long> {

}

package com.reboxed.entity;

import java.util.List;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode
@Builder
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long pId;

    private String title;
    private String description;
    private Double price;
    @Enumerated(EnumType.STRING)
    @Column(name = "productˍcategory")
    private ProductCategory productCategory;
    private Boolean isSold;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;
    
    @OneToMany(mappedBy = "product")
    private List<ProductImageDetail> productImg;
}

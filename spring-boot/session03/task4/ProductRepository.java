
package com.shopdesk.hardwareshop.repository;

import org.springframework.data.repository.CrudRepository;

import com.shopdesk.hardwareshop.model.Product;

public interface ProductRepository extends CrudRepository<Product, Long> {

}

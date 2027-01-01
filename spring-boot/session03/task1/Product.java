
package com.shopdesk.hardwareshop.model;

public class Product {

    private long id;
    private String productName;
    private String category;
    private int quantity;
    private int unitPrice;

    // Default Constructor
    public Product() {
    }

    // Parameterized Constructor
    public Product(long id, String productName,
            String category, int quantity, int unitPrice) {

        this.id = id;
        this.productName = productName;
        this.category = category;
        this.quantity = quantity;
        this.unitPrice = unitPrice;
    }

    // Getters and Setters

    public long getId() {
        return id;
    }

    public void setId(long id) {
        this.id = id;
    }

    public String getProductName() {
        return productName;
    }

    public void setProductName(String productName) {
        this.productName = productName;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public int getQuantity() {
        return quantity;
    }

    public void setQuantity(int quantity) {
        this.quantity = quantity;
    }

    public int getUnitPrice() {
        return unitPrice;
    }

    public void setUnitPrice(int unitPrice) {
        this.unitPrice = unitPrice;
    }
}

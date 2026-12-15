import swaggerJsdoc from "swagger-jsdoc";

const swaggerOptions: swaggerJsdoc.Options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "E-Pharmacy API",
      version: "1.0.0",
      description:
        "RESTful API for the E-Pharmacy application. Provides user authentication, product and pharmacy management, customer reviews, shopping cart functionality, and order processing.\n\nDeveloped by **Olha Borzhynska**.\n\n[LinkedIn](https://www.linkedin.com/in/olha-borzhynska/) | [GitHub](https://github.com/OlhaBorzhynska)",
    },
    servers: [
      {
        url: "https://e-pharmacy-backend-kml7.onrender.com",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
          description: "Enter your JWT access token.",
        },
      },

      schemas: {
        User: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              example: "65f1a2b3c4d5e6f789012345",
            },
            name: {
              type: "string",
              example: "John Doe",
            },
            email: {
              type: "string",
              format: "email",
              example: "john@example.com",
            },
            phone: {
              type: "string",
              example: "+380991234567",
            },
          },
        },

        RegisterRequest: {
          type: "object",
          required: ["name", "email", "phone", "password"],
          properties: {
            name: {
              type: "string",
              minLength: 2,
              maxLength: 50,
              example: "John Doe",
            },
            email: {
              type: "string",
              format: "email",
              example: "john@example.com",
            },
            phone: {
              type: "string",
              pattern: "^\\+?[1-9]\\d{7,14}$",
              example: "+380991234567",
            },
            password: {
              type: "string",
              minLength: 8,
              description:
                "Must contain at least one lowercase letter, one uppercase letter, one digit, and one special character.",
              example: "Password123!",
            },
          },
        },

        LoginRequest: {
          type: "object",
          required: ["email", "password"],
          properties: {
            email: {
              type: "string",
              format: "email",
              example: "john@example.com",
            },
            password: {
              type: "string",
              example: "Password123!",
            },
          },
        },

        AuthResponse: {
          type: "object",
          properties: {
            status: {
              type: "string",
              example: "success",
            },
            message: {
              type: "string",
              example: "User logged in successfully",
            },
            data: {
              type: "object",
              properties: {
                token: {
                  type: "string",
                  description: "JWT access token (valid for 1 day).",
                },
                user: {
                  $ref: "#/components/schemas/User",
                },
              },
            },
          },
        },

        UserInfoResponse: {
          type: "object",
          properties: {
            status: {
              type: "string",
              example: "success",
            },
            data: {
              type: "object",
              properties: {
                user: {
                  $ref: "#/components/schemas/User",
                },
              },
            },
          },
        },

        SuccessResponse: {
          type: "object",
          properties: {
            status: {
              type: "string",
              example: "success",
            },
            message: {
              type: "string",
              example: "User logged out successfully",
            },
          },
        },

        ErrorResponse: {
          type: "object",
          properties: {
            status: {
              type: "string",
              example: "error",
            },
            message: {
              type: "string",
              example: "Validation error",
            },
            errors: {
              type: "array",
              items: {
                type: "string",
              },
            },
          },
        },
        DescriptionSection: {
          type: "object",
          properties: {
            title: {
              type: "string",
              example: "Benefits",
            },
            text: {
              type: "string",
              example: "Supports cardiovascular health.",
            },
          },
        },

        DescriptionBlock: {
          type: "object",
          properties: {
            title: {
              type: "string",
              example: "Description",
            },
            text: {
              type: "string",
              example: "Product information and characteristics.",
            },
            sections: {
              type: "array",
              items: {
                $ref: "#/components/schemas/DescriptionSection",
              },
            },
          },
        },

        Product: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              example: "65f1a2b3c4d5e6f789012345",
            },
            name: {
              type: "string",
              example: "Vitamin C",
            },
            photo: {
              type: "string",
              example: "https://example.com/product.jpg",
            },
            brand: {
              type: "string",
              example: "Health Plus",
            },
            description: {
              type: "array",
              items: {
                $ref: "#/components/schemas/DescriptionBlock",
              },
            },
            suppliers: {
              type: "string",
              example: "Health Supplies Ltd.",
            },
            stock: {
              type: "number",
              minimum: 0,
              example: 50,
            },
            price: {
              type: "number",
              minimum: 0,
              example: 25.99,
            },
            category: {
              type: "string",
              enum: [
                "Medicine",
                "Heart",
                "Head",
                "Hand",
                "Leg",
                "Dental Care",
                "Skin Care",
              ],
              example: "Medicine",
            },
            createdAt: {
              type: "string",
              format: "date-time",
            },
            updatedAt: {
              type: "string",
              format: "date-time",
            },
          },
        },

        ProductReview: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              example: "65f1a2b3c4d5e6f789012346",
            },
            product: {
              type: "string",
              example: "65f1a2b3c4d5e6f789012345",
            },
            name: {
              type: "string",
              example: "John Doe",
            },
            photo: {
              type: "string",
              example: "https://example.com/avatar.jpg",
            },
            rating: {
              type: "number",
              minimum: 1,
              maximum: 5,
              example: 5,
            },
            testimonial: {
              type: "string",
              example: "Great product!",
            },
            createdAt: {
              type: "string",
              format: "date-time",
            },
            updatedAt: {
              type: "string",
              format: "date-time",
            },
          },
        },

        ProductsResponse: {
          type: "object",
          properties: {
            status: {
              type: "string",
              example: "success",
            },
            results: {
              type: "integer",
              example: 12,
            },
            totalProducts: {
              type: "integer",
              example: 60,
            },
            totalPages: {
              type: "integer",
              example: 5,
            },
            currentPage: {
              type: "integer",
              example: 1,
            },
            data: {
              type: "object",
              properties: {
                products: {
                  type: "array",
                  items: {
                    $ref: "#/components/schemas/Product",
                  },
                },
              },
            },
          },
        },

        ProductDetailsResponse: {
          type: "object",
          properties: {
            status: {
              type: "string",
              example: "success",
            },
            data: {
              type: "object",
              properties: {
                product: {
                  $ref: "#/components/schemas/Product",
                },
                averageRating: {
                  type: "number",
                  example: 4.8,
                },
                totalReviews: {
                  type: "integer",
                  example: 15,
                },
              },
            },
          },
        },

        ProductReviewsResponse: {
          type: "object",
          properties: {
            status: {
              type: "string",
              example: "success",
            },
            results: {
              type: "integer",
              example: 3,
            },
            totalReviews: {
              type: "integer",
              example: 15,
            },
            totalPages: {
              type: "integer",
              example: 5,
            },
            currentPage: {
              type: "integer",
              example: 1,
            },
            data: {
              type: "object",
              properties: {
                reviews: {
                  type: "array",
                  items: {
                    $ref: "#/components/schemas/ProductReview",
                  },
                },
              },
            },
          },
        },
        Store: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              example: "65f1a2b3c4d5e6f789012345",
            },
            name: {
              type: "string",
              example: "Healthy Life Pharmacy",
            },
            address: {
              type: "string",
              example: "12 Shevchenko Street",
            },
            city: {
              type: "string",
              example: "Kyiv",
            },
            phone: {
              type: "string",
              example: "+380991234567",
            },
            rating: {
              type: "number",
              minimum: 0,
              maximum: 5,
              example: 4.8,
            },
            status: {
              type: "string",
              enum: ["OPEN", "CLOSE"],
              example: "OPEN",
            },
            createdAt: {
              type: "string",
              format: "date-time",
            },
            updatedAt: {
              type: "string",
              format: "date-time",
            },
          },
        },
        NearestPharmacy: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              example: "65f1a2b3c4d5e6f789012345",
            },
            name: {
              type: "string",
              example: "Healthy Life Pharmacy",
            },
            address: {
              type: "string",
              example: "12 Shevchenko Street",
            },
            city: {
              type: "string",
              example: "Kyiv",
            },
            phone: {
              type: "string",
              example: "+380991234567",
            },
            rating: {
              type: "number",
              example: 4.8,
            },
            status: {
              type: "string",
              enum: ["OPEN", "CLOSE"],
              example: "OPEN",
            },
          },
        },
        CustomerReview: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              example: "65f1a2b3c4d5e6f789012345",
            },
            name: {
              type: "string",
              example: "John Doe",
            },
            testimonial: {
              type: "string",
              example: "Great service and fast delivery!",
            },
            createdAt: {
              type: "string",
              format: "date-time",
            },
            updatedAt: {
              type: "string",
              format: "date-time",
            },
          },
        },
        CartProduct: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              example: "65f1a2b3c4d5e6f789012345",
            },
            name: {
              type: "string",
              example: "Aspirin",
            },
            photo: {
              type: "string",
              example: "https://example.com/aspirin.jpg",
            },
            price: {
              type: "number",
              example: 12.5,
            },
            brand: {
              type: "string",
              example: "HealthCare",
            },
          },
        },
        CartItem: {
          type: "object",
          properties: {
            product: {
              $ref: "#/components/schemas/CartProduct",
            },
            quantity: {
              type: "integer",
              minimum: 1,
              example: 2,
            },
          },
        },
        Cart: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              example: "65f1a2b3c4d5e6f789012345",
            },
            user: {
              type: "string",
              example: "65f1a2b3c4d5e6f789012346",
            },
            items: {
              type: "array",
              items: {
                $ref: "#/components/schemas/CartItem",
              },
            },
            createdAt: {
              type: "string",
              format: "date-time",
            },
            updatedAt: {
              type: "string",
              format: "date-time",
            },
          },
        },
        UpdateCartRequest: {
          type: "object",
          required: ["items"],
          properties: {
            items: {
              type: "array",
              items: {
                type: "object",
                required: ["product", "quantity"],
                properties: {
                  product: {
                    type: "string",
                    example: "65f1a2b3c4d5e6f789012345",
                  },
                  quantity: {
                    type: "integer",
                    minimum: 1,
                    example: 2,
                  },
                },
              },
            },
          },
        },
        CheckoutRequest: {
          type: "object",
          required: ["name", "email", "phone", "address", "paymentMethod"],
          properties: {
            name: {
              type: "string",
              minLength: 2,
              maxLength: 50,
              example: "John Doe",
            },
            email: {
              type: "string",
              format: "email",
              example: "john@example.com",
            },
            phone: {
              type: "string",
              pattern: "^\\+?[1-9]\\d{7,14}$",
              example: "+380991234567",
            },
            address: {
              type: "string",
              minLength: 5,
              maxLength: 200,
              example: "12 Shevchenko Street, Kyiv",
            },
            paymentMethod: {
              type: "string",
              enum: ["Cash On Delivery", "Bank"],
              example: "Cash On Delivery",
            },
          },
        },
        OrderItem: {
          type: "object",
          properties: {
            product: {
              type: "string",
              example: "65f1a2b3c4d5e6f789012345",
            },
            name: {
              type: "string",
              example: "Aspirin",
            },
            photo: {
              type: "string",
              example: "https://example.com/aspirin.jpg",
            },
            price: {
              type: "number",
              example: 12.5,
            },
            quantity: {
              type: "integer",
              minimum: 1,
              example: 2,
            },
          },
        },
        Order: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              example: "65f1a2b3c4d5e6f789012345",
            },
            user: {
              type: "string",
              example: "65f1a2b3c4d5e6f789012346",
            },
            name: {
              type: "string",
              example: "John Doe",
            },
            email: {
              type: "string",
              format: "email",
              example: "john@example.com",
            },
            phone: {
              type: "string",
              example: "+380991234567",
            },
            address: {
              type: "string",
              example: "12 Shevchenko Street, Kyiv",
            },
            paymentMethod: {
              type: "string",
              enum: ["Cash On Delivery", "Bank"],
              example: "Cash On Delivery",
            },
            items: {
              type: "array",
              items: {
                $ref: "#/components/schemas/OrderItem",
              },
            },
            totalPrice: {
              type: "number",
              example: 25,
            },
            status: {
              type: "string",
              enum: [
                "Pending",
                "Confirmed",
                "Processing",
                "Shipped",
                "Delivered",
                "Completed",
                "Cancelled",
              ],
              example: "Pending",
            },
            createdAt: {
              type: "string",
              format: "date-time",
            },
            updatedAt: {
              type: "string",
              format: "date-time",
            },
          },
        },
      },
    },
  },

  apis: ["./src/routes/*.ts"],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

export default swaggerSpec;

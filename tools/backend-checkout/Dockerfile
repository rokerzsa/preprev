FROM eclipse-temurin:21-jre
WORKDIR /app
COPY target/backend-checkout-1.0.jar checkout.jar
COPY target/lib/ lib/
ENV SERVER_ADDRESS=0.0.0.0
ENV CHECKOUT_DATABASE=/app/checkout-data/orders
ENTRYPOINT ["java", "-cp", "checkout.jar:lib/*", "library.checkout.CheckoutApplication"]

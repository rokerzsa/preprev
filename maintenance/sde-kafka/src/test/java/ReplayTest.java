import java.time.Duration;
import java.util.*;
import java.util.concurrent.TimeUnit;
import org.apache.kafka.clients.consumer.*;
import org.apache.kafka.clients.producer.*;
import org.apache.kafka.common.TopicPartition;
import org.apache.kafka.common.serialization.*;
import org.junit.jupiter.api.*;
import org.springframework.kafka.test.EmbeddedKafkaKraftBroker;
import static org.junit.jupiter.api.Assertions.*;

class ReplayTest {
    private final TopicPartition partition = new TopicPartition("orders", 0);

    private KafkaConsumer<String,String> reader(String brokers, String group) {
        var consumer = new KafkaConsumer<String,String>(Map.of(
            "bootstrap.servers", brokers, "group.id", group,
            "enable.auto.commit", false, "auto.offset.reset", "earliest"),
            new StringDeserializer(), new StringDeserializer());
        consumer.subscribe(List.of(partition.topic()));
        return consumer;
    }

    private ConsumerRecord<String,String> next(KafkaConsumer<String,String> reader) {
        long end = System.nanoTime() + TimeUnit.SECONDS.toNanos(30);
        while (System.nanoTime() < end) {
            var records = reader.poll(Duration.ofMillis(500));
            if (!records.isEmpty()) return records.iterator().next();
        }
        throw new AssertionError("No record received before deadline");
    }

    @Test @Timeout(150)
    void restartBeforeCommit() throws Exception {
        var broker = new EmbeddedKafkaKraftBroker(1, 1, partition.topic());
        try {
            broker.afterPropertiesSet();
            String address = broker.getBrokersAsString();
            try (var producer = new KafkaProducer<String,String>(
                    Map.of("bootstrap.servers", address, "acks", "all"),
                    new StringSerializer(), new StringSerializer())) {
                for (int i = 0; i <= 42; i++) {
                    var record = new ProducerRecord<>("orders", 0, "O8", "E" + i);
                    assertEquals(i, producer.send(record).get(10, TimeUnit.SECONDS).offset());
                }
            }
            Set<String> ledger = new HashSet<>();
            try (var billing = reader(address, "billing")) {
                assertEquals(0, next(billing).offset());
                billing.seek(partition, 42);
                billing.commitSync(Map.of(partition, new OffsetAndMetadata(42)));
                var event = next(billing);
                assertEquals(42, event.offset());
                assertTrue(ledger.add(event.value()));
                // Stop with the effect recorded but without committing 43.
            }
            try (var replacement = reader(address, "billing")) {
                var replay = next(replacement);
                assertEquals(42, replay.offset());
                assertFalse(ledger.add(replay.value()));
                replacement.commitSync(Map.of(partition, new OffsetAndMetadata(43)));
                assertEquals(43, replacement.committed(Set.of(partition)).get(partition).offset());
            }
            try (var analytics = reader(address, "analytics")) {
                assertEquals(0, next(analytics).offset());
                analytics.seek(partition, 42);
                assertEquals("E42", next(analytics).value());
            }
        } finally {
            broker.destroy();
        }
    }
}

package revision;

import org.junit.jupiter.api.condition.DisabledIfSystemProperty;

@DisabledIfSystemProperty(named = "sql.test.docker", matches = "(?i)true")
class LocalTest extends CommittedContract {}

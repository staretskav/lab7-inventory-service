CREATE TABLE IF NOT EXISTS items (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(255) NOT NULL
        CHECK (length(trim(name)) > 0),
    description TEXT NOT NULL DEFAULT '',
    photo_filename TEXT,
    photo_mime TEXT
);
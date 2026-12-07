-- Back up the database before running this migration.
-- Select the application database before executing the script.

ALTER TABLE publicaciones
  ADD COLUMN editorial VARCHAR(255) NULL AFTER titulo;

UPDATE publicaciones p
LEFT JOIN editoriales e ON e.ideditorial = p.ideditorial
SET p.editorial = COALESCE(
  e.nombre,
  IF(p.ideditorial IS NULL, 'Sin editorial', CONCAT('Editorial ', p.ideditorial))
);

SET @editorial_fk = (
  SELECT CONSTRAINT_NAME
  FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE
  WHERE TABLE_SCHEMA = DATABASE()
    AND TABLE_NAME = 'publicaciones'
    AND COLUMN_NAME = 'ideditorial'
    AND REFERENCED_TABLE_NAME = 'editoriales'
  LIMIT 1
);

SET @drop_editorial_fk = IF(
  @editorial_fk IS NULL,
  'SELECT 1',
  CONCAT(
    'ALTER TABLE `publicaciones` DROP FOREIGN KEY `',
    REPLACE(@editorial_fk, '`', '``'),
    '`'
  )
);

PREPARE drop_editorial_fk_statement FROM @drop_editorial_fk;
EXECUTE drop_editorial_fk_statement;
DEALLOCATE PREPARE drop_editorial_fk_statement;

ALTER TABLE publicaciones
  MODIFY COLUMN editorial VARCHAR(255) NOT NULL,
  DROP COLUMN ideditorial;

# Backend

## Separar publicaciones y editoriales

Before deploying the backend changes, back up the MySQL database and run
`migrations/001_independent_publication_editorials.sql` against the application
database. The migration copies each publication's current editorial name into
the publication row, removes the foreign key and `ideditorial` column, and
leaves the editorial text unchanged if an editorial is later edited or deleted.

After the migration, publication records store their editorial as independent
text. Deploy the backend and frontend together so the publication form sends
the new `editorial` field.

ALTER TABLE patch_notes ADD COLUMN author_hash TEXT;
ALTER TABLE patch_notes ADD COLUMN revision INTEGER NOT NULL DEFAULT 0;
ALTER TABLE patch_notes ADD COLUMN deleted INTEGER NOT NULL DEFAULT 0;
ALTER TABLE patch_shares ADD COLUMN note_epoch INTEGER NOT NULL DEFAULT 0;

CREATE TRIGGER patch_note_mutated AFTER UPDATE OF revision ON patch_notes
BEGIN
 UPDATE patch_shares SET note_epoch=note_epoch+1 WHERE id=NEW.share_id;
 UPDATE patch_notes SET parent_seq=NEW.parent_seq WHERE NEW.deleted=1 AND share_id=NEW.share_id AND parent_seq=NEW.seq;
END;

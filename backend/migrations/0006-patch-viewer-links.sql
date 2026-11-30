ALTER TABLE patch_shares ADD COLUMN extra_links TEXT NOT NULL DEFAULT '[]';
ALTER TABLE patch_shares ADD COLUMN extension_requests TEXT NOT NULL DEFAULT '{}';
ALTER TABLE patch_shares ADD COLUMN link_revision INTEGER NOT NULL DEFAULT 0;
